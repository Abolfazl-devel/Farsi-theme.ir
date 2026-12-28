<?php
session_start();

// check login
if (!isset($_SESSION['username'])) {
    header("Location: ./login.html");
    exit();
}

$username = $_SESSION['username'];
$name = $_SESSION['name'];

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    if (isset($_POST['logout'])) {
        session_unset();
        session_destroy();
        exit();
    }
    ;
}
;
// check login

//timer for logout
$timeout_duration = 2 * 60 * 60;
$last_activity_minutes = '';
if (isset($_SESSION['last_activity'])) {
    $inactive_duration = time() - $_SESSION['last_activity'];

    if ($inactive_duration > $timeout_duration) {
        session_unset();
        session_destroy();
        header("Location: login.html");
        exit();
    }
    $last_activity_minutes = round($inactive_duration / 60);
}
if (!isset($_SESSION['last_activity'])) {
    $_SESSION['last_activity'] = time();
}
//timer for logout
?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=1000">
    <link rel="stylesheet" type="text/css" href="css/main.css" rel="preload">
    <link rel="stylesheet" type="text/css" href="css/inbox.css">
    <link rel="icon" type="image/svg-icon" href="img/tab-logo.svg">
    <title>پیام ها</title>
</head>

<body class="color-white background-1">
    <div class="continer">
        <!-- start header -->
        <div class="w-100 d-flex j-content-cen">
            <div class="header mx-width w-100 d-flex j-content-space-bet a-items-cen normal-padding">
                <a href="index.html">
                    <img src="img/logo.svg">
                </a>
                <div class="header__log-out d-flex column a-items-cen box-background" style="display: none;"
                    id="header__log-out">
                    <i class="fas fa-times"></i>
                    <span>
                        <?php
                        if ($_SESSION['username'] == 'Abolfazl Abbasi') {
                            echo "Owner";
                        } else {
                            echo 'Admin';
                        }
                        ?>
                    </span>
                    <img src="img/profile.jpg" alt="">
                    <button class="background-1" id="header__log-out--button">log out</button>
                </div>
                <div class="header__profile">
                    <img src="img/profile.jpg" alt="" id="header__profile">
                </div>
                <div>
                    <i class="select-arrow"></i>
                    <div class="header__profile-hover box-background">
                        <p>Farsi Theme</p>
                        <p><?php echo $username; ?></p>
                        <p>
                            <?php
                            if ($_SESSION['username'] == 'Abolfazl Abbasi') {
                                echo "Owner";
                            } else {
                                echo 'Admin';
                            }
                            ?>
                        </p>
                    </div>
                </div>
            </div>
        </div>
        <!-- end header -->

        <!-- start toolbar -->
        <div class="w-100 d-flex j-content-cen">
            <div class="toolbar mx-width w-100 d-flex j-content-space-bet a-items-cen">
                <div class="d-flex a-items-cen g-30">
                    <div class="toolbar__back a-items-cen j-content-cen" style="display: none;" id="toolbar__back">
                        <i class="fa-solid fa-arrow-right"></i>
                        <div class="box-background" style="display: none;" id="toolbar__back--dit">
                            <p>بازگشت</p>
                        </div>
                    </div>
                    <div class="toolbar__filter-select d-flex j-content-space-bet" id="toolbar__filter-select">
                        <div class="d-flex j-content-cen a-items-cen" style="width: 30px; height: 40px;"
                            id="select-messages">
                            <div class="toolbar__filter-select--filter d-flex a-items-cen j-content-cen">
                                <i class="fas fa-minus d-flex a-items-cen j-content-cen" style="display: none;"
                                    id="del-filter"></i>
                                <i class='fas fa-check d-flex a-items-cen j-content-cen select'
                                    style="display: none;"></i>
                            </div>
                        </div>
                        <div class="toolbar__filter-select--select d-flex a-items-cen"
                            id="toolbar__filter-select--select">
                            <i class="select-arrow"></i>
                            <div class="box-background" style="display:none;" id="filterBox">
                                <p id="allSelect">همه</p>
                                <p id="noFilter">هیچکدام</p>
                                <p id="unread">خوانده نشده ها</p>
                                <p id="read">خوانده شده ها</p>
                            </div>
                        </div>
                        <div class="box-background" style="display: none;" id="toolbar__filter-select--dit">
                            <p>انتخاب کردن</p>
                        </div>
                    </div>
                    <div class="toolbar__refresh a-items-cen j-content-cen" id="toolbar__refresh"
                        style="display: flex;">
                        <div style="transform: scale(1); opacity: 0;" class="w-100" id="toolbar__refresh--click-ani">
                        </div>
                        <i class="fas fa-redo"></i>
                        <div id="toolbar__refresh--dit" style="display: none;" class="box-background">
                            <p>رفرش</p>
                        </div>
                    </div>
                    <div class="toolbar__del a-items-cen j-content-cen" style="display: none;" id="toolbar__del">
                        <img src="img/bin.svg" alt="حذف کردن">
                        <div id="toolbar__del--dit" style="display: none;" class="box-background">
                            <p>حذف</p>
                        </div>
                    </div>
                    <div class="toolbar__unread a-items-cen j-content-cen" style="display: none;" id="toolbar__unread">
                        <img src="img/unread.svg" alt="علامت زدن به عنوان خوانده نشده">
                        <div id="toolbar__del--dit" style="display: none;" class="box-background">
                            <p>علامت زدن به عنوان خوانده نشده</p>
                        </div>
                    </div>
                    <div class="toolbar__more d-flex a-items-cen j-content-cen" id="toolbar__more"
                        style=" outline: none;">
                        <i class="fas fa-ellipsis-v"></i>
                        <div id="toolbar-option" class="box-background a-items-cen j-content-cen"
                            style="display: none;">
                            <p class="w-100" id="readAllMessage">علامت زدن به عنوان خوانده شده (همه)</p>
                        </div>
                        <div id="toolbar__more--dit" style="display: none;" class="box-background">
                            <p>گزینه های بیشتر</p>
                        </div>
                    </div>
                </div>
                <div class="d-flex g-30 a-items-cen" id="changeArrows" style="display: none;">
                    <div>
                        <span id="open-email-index"></span>
                        <span>از</span>
                        <span id="all-email-lenght"></span>
                    </div>
                    <div class="d-flex g-30 toolbar__arrows">
                        <div class="toolbar__arrows--right-arrow d-flex a-items-cen j-content-cen"
                            id="toolbar__arrows--right-arrow">
                            <i class="fas fa-chevron-right"></i>
                        </div>
                        <div class="toolbar__arrows--left-arrow d-flex a-items-cen j-content-cen"
                            id="toolbar__arrows--left-arrow">
                            <i class="fas fa-chevron-left"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- end toolbar -->

        <!-- loading messages -->
        <div class="loading-messages w-100 d-flex j-content-cen" style="top: -100px;" id="loading-messages">
            <div class="box-background">
                <div></div>
                <p>درحال بارگذاری...</p>
            </div>
        </div>
        <!-- loading messages -->

        <!-- start inbox -->
        <div class="w-100 d-flex j-content-cen normal-padding">
            <div class="inbox mx-width w-100 normal-padding" id="inbox">
                <?php
                if ($_SERVER['REQUEST_METHOD'] === 'POST' && !isset($_POST['logout'])) {
                    $name = isset($_POST['name']) ? $_POST['name'] : '';
                    $email = isset($_POST['email']) ? $_POST['email'] : '';
                    $text = isset($_POST['text']) ? $_POST['text'] : '';
                    $servise = isset($_POST['servise']) ? $_POST['servise'] : '';
                    $timeSent = isset($_POST['timeSent']) ? $_POST['timeSent'] : '';
                    $TXTTime = isset($_POST['TXTTime']) ? $_POST['TXTTime'] : '';
                    $phoneNumber = isset($_POST['phoneNumber']) ? $_POST['phoneNumber'] : '';

                    $newDivId = '';
                    $filePath = './info/createId.txt';
                    if (file_exists($filePath)) {
                        $fileContent = file_get_contents($filePath);

                        $currentNumber = (int) $fileContent;

                        $newDivId = $currentNumber + 1;

                        file_put_contents($filePath, $newDivId);
                    }
                    ;

                    $htmlToSave = "
    <div class='inbox__item j-content-space-bet unread' style='display: flex;' id='" . htmlspecialchars($newDivId) . "'>
        <div class='inbox__item--select d-flex a-items-cen'>
            <div class='item--select__parent'>
                <div>
                     <i class='fas fa-check a-items-cen j-content-cen select' style='display: none;'></i>
                </div>
            </div>
        </div>
        <div class='inbox__item--name d-flex a-items-cen'>
            <p>" . htmlspecialchars($name) . "</p>
        </div>
        <div class='inbox__item--subject d-flex a-items-cen'>
            <p>" . htmlspecialchars($servise) . "</p>
        </div>
        <div class='inbox__item--time d-flex a-items-cen'>
            <p>" . htmlspecialchars($timeSent) . "</p>
        </div>
        <div class='inbox__item--del d-flex a-items-cen'>
            <img src='img/bin.svg' alt='حذف کردن'>
        </div>
        <div class='inbox__item--txt background-1 normal-padding' style='display: none;'>
            <div class='item--txt__title d-flex j-content-space-bet a-items-cen'>
                <p>" . htmlspecialchars($servise) . "</p>
                <div class='d-flex g-30'>
                    <div class='d-flex a-items-cen j-content-cen print-email'>
                        <i class='fas fa-print'></i>
                    </div>
                    <div class='d-flex a-items-cen j-content-cen item--txt__title--single-e'>
                        <i class='fas fa-external-link-alt'></i>
                    </div>
                </div>
            </div>
            <div class='item--txt__user d-flex j-content-space-bet'>
                <div class='d-flex a-items-cen'>
                    <img src='img/email-user.svg' alt=''>
                    <div>
                        <span>" . htmlspecialchars($name) . "</span>
                        <span class='item--txt__user--email'>از:" . htmlspecialchars($email) . "</span>
                        <div class ='item--txt__user--info'>
                            اطلاعات
                            <i class='select-arrow'></i>
                        <div style='display: none' class ='user--info__about box-background'>
                            <p>اسم:" . htmlspecialchars($name) . "</p>
                            <p>از:" . htmlspecialchars($email) . "</p>
                            <p>" . htmlspecialchars($phoneNumber) . "</p>
                            <p>در تاریخ: " . htmlspecialchars($TXTTime) . "</p>
                            <p>موضوع: " . htmlspecialchars($servise) . "</p>
                        </div>
                        </div>
                    </div>
                </div>
                <div class='d-flex g-30 a-items-cen'>
                    <span>" . htmlspecialchars($TXTTime) . "</span>
                    <i class='fas fa-ellipsis-v normal-padding item--txt__user--optionsParent'></i>
                    <div class='column box-background item--txt__user--options' style='display: none;'>
                        <p class='d-flex a-items-cen print-email'>
                            پرینت
                            <i class='fas fa-print'></i>
                        </p>
                        <p class='d-flex a-items-cen user--options__del'>
                            حذف کردن
                            <img src='img/bin.svg' alt='حذف کردن'>
                        </p>
                        <p class='d-flex a-items-cen user--options__unread'>
                            علامت زدن به عنوان خوانده نشده
                            <i class='fas fa-circle'></i>
                        </p>
                    </div>
                </div>
            </div>
            <div class='item--txt__txt w-100 d-flex j-content-cen'>
                <div>
                    <p class='w-100 d-flex j-content-cen'>" . htmlspecialchars($name) . "</p>
                    <p>" . htmlspecialchars($text) . "</p>
                </div>
            </div>
        </div>
    </div>";

                    $existingContent = file_exists('info/inboxData.html') ? file_get_contents('info/inboxData.html') : '';

                    $bodyStartPos = strpos($existingContent, '<body>');
                    if ($bodyStartPos !== false) {
                        $bodyEndPos = strpos($existingContent, '</body>', $bodyStartPos);

                        if ($bodyEndPos !== false) {
                            $newContent = substr($existingContent, 0, $bodyStartPos + 6) . $htmlToSave . substr($existingContent, $bodyStartPos + 6);
                        } else {
                            $newContent = $existingContent . $htmlToSave;
                        }
                    } else {
                        $newContent = $existingContent . $htmlToSave;
                    }

                    file_put_contents('info/inboxData.html', $newContent);

                    echo $htmlToSave;

                }
                if (file_exists('info/inboxData.html')) {
                    echo file_get_contents('info/inboxData.html');
                }
                ?>
            </div>
        </div>
        <!-- end inbox -->

        <!-- loading -->
        <div class="loading-parent w-100" id="loading-parent">
            <div class="loading">
                <svg preserveAspectRatio="none" viewBox="0 0 1000 3000">
                    <path d="M0,3005 Q300,2950 500,2950 Q700,2950 1000,3005 V0 H0 Z"></path>
                </svg>
                <div class="loading__text d-flex j-content-cen a-items-cen">
                    <span>فارسی تم</span>
                </div>
            </div>
        </div>
        <!-- loading -->

        <!-- start warning message -->
        <div class="w-100 normal-padding"
            style="justify-content: end; position: fixed; bottom: 40px;animation: open-div 0.3s ease; display: none; z-index: 3;"
            id="warning-message">
            <div class="warning-message d-flex g-30 box-background a-items-cen normal-padding">
                <p id="warning-txt"></p>
                <button id="undo">
                    <span>بازگشت</span>
                </button>
                <button id="close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
        <!-- end warning message -->


        <!-- start last login -->
        <div class="w-100 d-flex j-content-cen">
            <div class="last-login mx-width">
                <span>last login :</span>
                <span id="login-time">
                    <?php
                    if ($last_activity_minutes !== '') {
                        echo $last_activity_minutes;
                    }
                    ?>
                </span>
                <span>min</span>
            </div>
        </div>
        <!-- end last login -->

    </div>
    <script src="js/loading.js" defer></script>
    <script type="module" src="js/inbox.js"></script>
    <script src="js/close-warning.js" type="module"></script>
    <script src="js/show-info.js"></script>
</body>

</html>