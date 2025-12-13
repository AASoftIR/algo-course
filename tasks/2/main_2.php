<?php

// تابع تبدیل سه ستونی به ماتریس معمولی
function toNormalMatrix($threeCol, $rows, $cols) {
    // ایجاد ماتریس خالی
    $mat = array_fill(0, $rows, array_fill(0, $cols, 0));

    // هر مقدار غیرصفر را در جای خودش قرار می‌دهیم
    foreach ($threeCol as $t) {
        $r = $t[0];
        $c = $t[1];
        $v = $t[2];

        $mat[$r][$c] = $v;
    }

    return $mat;
}

// ------------------ برنامه اصلی ---------------------

echo "ورود ماتریس سه ستونی (هر سطر: row col value):\n";
$three = [];

for ($i = 0; $i < 5; $i++) {
    echo "سطر سه‌ستونی $i:\n";
    echo "row: ";
    $r = intval(trim(fgets(STDIN)));

    echo "col: ";
    $c = intval(trim(fgets(STDIN)));

    echo "value: ";
    $v = intval(trim(fgets(STDIN)));

    $three[] = [$r, $c, $v];
}

// تبدیل به ماتریس کامل
$normal = toNormalMatrix($three, 5, 3);

echo "\nماتریس معمولی 5x3:\n";
for ($i = 0; $i < 5; $i++) {
    for ($j = 0; $j < 3; $j++) {
        echo $normal[$i][$j] . " ";
    }
    echo "\n";
}
