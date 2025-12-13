<?php

// تابعی برای مرتب‌سازی آرایه دانشجویان بر اساس کد دانشجویی (مرتب سازی ساده)
function sortStudents(&$arr) {
    // مرتب‌سازی ساده حبابی، نه هوشمند، کاملاً دانشجویی و قابل‌فهم
    $n = count($arr);
    for ($i = 0; $i < $n - 1; $i++) {
        for ($j = 0; $j < $n - $i - 1; $j++) {
            // اگر کد دانشجویی قبلی بزرگ‌تر باشد جابه‌جا می‌کنیم
            if ($arr[$j]["code"] > $arr[$j + 1]["code"]) {
                $temp = $arr[$j];
                $arr[$j] = $arr[$j + 1];
                $arr[$j + 1] = $temp;
            }
        }
    }
}

// تابع جستجوی دودویی برای یافتن دانشجو با کد خاص
function binarySearch($arr, $x) {
    $low = 0;
    $high = count($arr) - 1;

    // الگوریتم خیلی کلاسیک جستجوی دودویی
    while ($low <= $high) {
        $mid = intval(($low + $high) / 2);

        if ($arr[$mid]["code"] == $x) {
            return $mid; // پیدا شد!
        }
        if ($arr[$mid]["code"] < $x) {
            $low = $mid + 1;
        } else {
            $high = $mid - 1;
        }
    }

    return -1; // پیدا نشد
}

// --------------------- برنامه اصلی -----------------------

$students = [];

// دریافت اطلاعات 10 دانشجو
for ($i = 0; $i < 10; $i++) {
    echo "نام دانشجو: ";
    $name = trim(fgets(STDIN));

    echo "نام خانوادگی: ";
    $family = trim(fgets(STDIN));

    echo "کد دانشجویی: ";
    $code = intval(trim(fgets(STDIN)));

    // ذخیره ساختار دانشجو در آرایه
    $students[] = [
        "name" => $name,
        "family" => $family,
        "code" => $code
    ];
}

// مرتب‌سازی بر اساس کد
sortStudents($students);

echo "\nدانشجویان مرتب شده بر اساس کد:\n";
foreach ($students as $s) {
    echo $s["code"] . " - " . $s["name"] . " " . $s["family"] . "\n";
}

// جستجوی دودویی
echo "\nکد دانشجویی مورد جستجو را وارد کنید: ";
$x = intval(trim(fgets(STDIN)));

$index = binarySearch($students, $x);

if ($index >= 0) {
    echo "دانشجو پیدا شد:\n";
    echo $students[$index]["code"] . " - " . $students[$index]["name"] . " " . $students[$index]["family"] . "\n";
} else {
    echo "دانشجویی با این کد وجود ندارد.\n";
}
