<?php
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $filePath = '../info/inboxData.html';

    if (!isset($_POST['doRefresh'])) {
        if (file_exists($filePath)) {
            $fp = fopen($filePath, 'r+');
            if (flock($fp, LOCK_EX)) {
                $html = stream_get_contents($fp);
                if (trim($html) === '') {
                    flock($fp, LOCK_UN);
                    fclose($fp);
                    exit;
                }

                libxml_use_internal_errors(true);
                $dom = new DOMDocument();
                $dom->loadHTML(mb_convert_encoding($html, 'HTML-ENTITIES', from_encoding: 'UTF-8'), LIBXML_HTML_NODEFDTD | LIBXML_HTML_NOIMPLIED);
                libxml_clear_errors();
                $xpath = new DOMXPath($dom);

                if (isset($_POST['divIndex']) || isset($_POST['unread'])) {
                    if (isset($_POST['divIndex'])) {
                        $readDiv = $dom->getElementById($_POST['divIndex']);
                        if ($readDiv) {
                            $class = $readDiv->getAttribute('class');
                            $class = str_replace('unread', 'read', $class);
                            $readDiv->setAttribute('class', $class);
                        }
                    } else {
                        $unreadDiv = $dom->getElementById($_POST['unread']);
                        if ($unreadDiv) {
                            $class = $unreadDiv->getAttribute('class');
                            if (in_array('read', explode(' ', $class))) {
                                $class = str_replace('read', 'unread', $class);
                                $unreadDiv->setAttribute('class', $class);
                            }
                        }
                    }
                } elseif (isset($_POST['unreadAll'])) {
                    $divs = $xpath->query("//*[contains(concat(' ', normalize-space(@class), ' '), ' inbox__item ')]");
                    foreach ($divs as $allDivs) {
                        $class = $allDivs->getAttribute('class');
                        $class = str_replace('unread', 'read', $class);
                        $allDivs->setAttribute('class', $class);
                    }
                } elseif (isset($_POST['whitchId'])) {
                    $del = $dom->getElementById($_POST['whitchId']);
                    if ($del) {
                        $del->parentNode->removeChild($del);
                    }
                }

                $newHtml = $dom->saveHTML();
                $newHtml = mb_convert_encoding($newHtml, 'UTF-8', 'HTML-ENTITIES');

                ftruncate($fp, 0);
                rewind($fp);
                fwrite($fp, $newHtml);
                fflush($fp);

                flock($fp, LOCK_UN);
                fclose($fp);
            }
        }
    } else {
        echo file_get_contents($filePath);
    }
}
?>