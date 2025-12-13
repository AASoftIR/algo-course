<?php

// تابع تبدیل ماتریس معمولی به سه‌ستونی
function toThreeColumn($matrix) {
    $rows = count($matrix);
    $cols = count($matrix[0]);

    $result = [];

    // پیمایش ساده
    for ($i = 0; $i < $rows; $i++) {
        for ($j = 0; $j < $cols; $j++) {
            if ($matrix[$i][$j] != 0) {
                // ذخیره در سه ستون
                $result[] = [$i, $j, $matrix[$i][$j]];
            }
        }
    }

    return $result;
}

// ------------------ برنامه اصلی ---------------------

// ماتریس 5x10
$matrix = [];

echo "ورود ماتریس خلوت 5x10 (عدد صفر یا غیرصفر وارد کنید):\n";

for ($i = 0; $i < 5; $i++) {
    for ($j = 0; $j < 10; $j++) {
        echo "[$i][$j] = ";
        $matrix[$i][$j] = intval(trim(fgets(STDIN)));
    }
}

$three = toThreeColumn($matrix);

echo "\nنمایش ماتریس به صورت سه ستونی:\n";
echo "Row | Col | Val\n";
foreach ($three as $t) {
    echo $t[0] . "     " . $t[1] . "     " . $t[2] . "\n";
}
