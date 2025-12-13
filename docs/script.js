const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');
const dotsNav = document.querySelector('.carousel-indicators');
const dots = Array.from(dotsNav.children);

const slideWidth = slides[0].getBoundingClientRect().width;

// Arrange the slides next to one another
const setSlidePosition = (slide, index) => {
    slide.style.left = slideWidth * index + 'px';
};
slides.forEach(setSlidePosition);

const moveToSlide = (track, currentSlide, targetSlide) => {
    track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
    currentSlide.classList.remove('current-slide');
    targetSlide.classList.add('current-slide');
};

const updateDots = (currentDot, targetDot) => {
    currentDot.classList.remove('current-indicator');
    targetDot.classList.add('current-indicator');
};

const hideShowArrows = (slides, prevButton, nextButton, targetIndex) => {
    if (targetIndex === 0) {
        prevButton.style.display = 'none';
        nextButton.style.display = 'flex';
    } else if (targetIndex === slides.length - 1) {
        prevButton.style.display = 'flex';
        nextButton.style.display = 'none';
    } else {
        prevButton.style.display = 'flex';
        nextButton.style.display = 'flex';
    }
};

// Initial arrow state
hideShowArrows(slides, prevButton, nextButton, 0);

// Click left, move slides to the left
prevButton.addEventListener('click', e => {
    const currentSlide = track.querySelector('.current-slide');
    const prevSlide = currentSlide.previousElementSibling;
    const currentDot = dotsNav.querySelector('.current-indicator');
    const prevDot = currentDot.previousElementSibling;
    const prevIndex = slides.findIndex(slide => slide === prevSlide);

    moveToSlide(track, currentSlide, prevSlide);
    updateDots(currentDot, prevDot);
    hideShowArrows(slides, prevButton, nextButton, prevIndex);
});

// Click right, move slides to the right
nextButton.addEventListener('click', e => {
    const currentSlide = track.querySelector('.current-slide');
    const nextSlide = currentSlide.nextElementSibling;
    const currentDot = dotsNav.querySelector('.current-indicator');
    const nextDot = currentDot.nextElementSibling;
    const nextIndex = slides.findIndex(slide => slide === nextSlide);

    moveToSlide(track, currentSlide, nextSlide);
    updateDots(currentDot, nextDot);
    hideShowArrows(slides, prevButton, nextButton, nextIndex);
});

// Dot indicators
dotsNav.addEventListener('click', e => {
    const targetDot = e.target.closest('button');

    if (!targetDot) return;

    const currentSlide = track.querySelector('.current-slide');
    const currentDot = dotsNav.querySelector('.current-indicator');
    const targetIndex = dots.findIndex(dot => dot === targetDot);
    const targetSlide = slides[targetIndex];

    moveToSlide(track, currentSlide, targetSlide);
    updateDots(currentDot, targetDot);
    hideShowArrows(slides, prevButton, nextButton, targetIndex);
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    const currentSlide = track.querySelector('.current-slide');
    const currentDot = dotsNav.querySelector('.current-indicator');
    const currentIndex = slides.findIndex(slide => slide === currentSlide);

    if (e.key === 'ArrowLeft') {
        // Move to previous slide
        if (currentIndex > 0) {
            const prevSlide = currentSlide.previousElementSibling;
            const prevDot = currentDot.previousElementSibling;
            moveToSlide(track, currentSlide, prevSlide);
            updateDots(currentDot, prevDot);
            hideShowArrows(slides, prevButton, nextButton, currentIndex - 1);
        }
    } else if (e.key === 'ArrowRight') {
        // Move to next slide
        if (currentIndex < slides.length - 1) {
            const nextSlide = currentSlide.nextElementSibling;
            const nextDot = currentDot.nextElementSibling;
            moveToSlide(track, currentSlide, nextSlide);
            updateDots(currentDot, nextDot);
            hideShowArrows(slides, prevButton, nextButton, currentIndex + 1);
        }
    }
});

// Global function for HTML onclick
window.moveSlide = (direction) => {
    if (direction === 1) nextButton.click();
    else prevButton.click();
};

window.currentSlide = (index) => {
    dots[index].click();
};


// --- Code Content ---

const code1 = `<?php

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

echo "\\nدانشجویان مرتب شده بر اساس کد:\\n";
foreach ($students as $s) {
    echo $s["code"] . " - " . $s["name"] . " " . $s["family"] . "\\n";
}

// جستجوی دودویی
echo "\\nکد دانشجویی مورد جستجو را وارد کنید: ";
$x = intval(trim(fgets(STDIN)));

$index = binarySearch($students, $x);

if ($index >= 0) {
    echo "دانشجو پیدا شد:\\n";
    echo $students[$index]["code"] . " - " . $students[$index]["name"] . " " . $students[$index]["family"] . "\\n";
} else {
    echo "دانشجویی با این کد وجود ندارد.\\n";
}
`;

const code2_1 = `<?php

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

echo "ورود ماتریس خلوت 5x10 (عدد صفر یا غیرصفر وارد کنید):\\n";

for ($i = 0; $i < 5; $i++) {
    for ($j = 0; $j < 10; $j++) {
        echo "[$i][$j] = ";
        $matrix[$i][$j] = intval(trim(fgets(STDIN)));
    }
}

$three = toThreeColumn($matrix);

echo "\\nنمایش ماتریس به صورت سه ستونی:\\n";
echo "Row | Col | Val\\n";
foreach ($three as $t) {
    echo $t[0] . "     " . $t[1] . "     " . $t[2] . "\\n";
}
`;

const code2_2 = `<?php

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

echo "ورود ماتریس سه ستونی (هر سطر: row col value):\\n";
$three = [];

for ($i = 0; $i < 5; $i++) {
    echo "سطر سه‌ستونی $i:\\n";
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

echo "\\nماتریس معمولی 5x3:\\n";
for ($i = 0; $i < 5; $i++) {
    for ($j = 0; $j < 3; $j++) {
        echo $normal[$i][$j] . " ";
    }
    echo "\\n";
}
`;

const code3 = `<?php
// یک نود ساده برای لیست پیوندی
class Node {
    public $value;
    public $next;

    public function __construct($v) {
        $this->value = $v;
        $this->next = null;
    }
}

// یک لیست پیوندی ساده با درج مرتب‌شده
class SortedLinkedList {
    private $head = null;

    // درج عدد به صورت مرتب
    public function insert($num) {
        $newNode = new Node($num);

        // اگر لیست خالی است یا عدد جدید کوچکتر از اولین عنصر است
        // مستقیم در ابتدا قرار می‌گیرد
        if ($this->head === null || $num < $this->head->value) {
            // توضیح فارسی: درج در ابتدای لیست
            $newNode->next = $this->head;
            $this->head = $newNode;
            return;
        }

        // در غیر این صورت باید جلو برویم تا جای مناسب را پیدا کنیم
        $current = $this->head;

        // توضیح فارسی: دنبال یک نود می‌گردیم که مقدارش از عدد جدید بزرگ‌تر باشد
        while ($current->next !== null && $current->next->value < $num) {
            $current = $current->next;
        }

        // درج نود بین current و current->next
        $newNode->next = $current->next;
        $current->next = $newNode;
    }

    // نمایش لیست به صورت مرتب شده
    public function display() {
        if ($this->head === null) {
            echo "لیست خالی است.\\n";
            return;
        }

        $current = $this->head;
        echo "اعداد: ";

        while ($current !== null) {
            echo $current->value . " ";
            $current = $current->next;
        }
        echo "\\n";
    }
}

// --- برنامه اصلی ---

$list = new SortedLinkedList();

while (true) {
    echo "\\n------ منو ------\\n";
    echo "1. درج عدد جدید\\n";
    echo "2. نمایش اعداد\\n";
    echo "3. خروج\\n";
    echo "انتخاب شما: ";

    $choice = trim(fgets(STDIN));

    if ($choice == "1") {
        echo "عدد را وارد کنید: ";
        $num = intval(trim(fgets(STDIN)));
        $list->insert($num);
        echo "عدد با موفقیت درج شد.\\n";

    } elseif ($choice == "2") {
        $list->display();

    } elseif ($choice == "3") {
        echo "خروج از برنامه...\\n";
        break;

    } else {
        echo "گزینه اشتباه است، دوباره تلاش کنید.\\n";
    }
}
`;

// Inject code and highlight
document.getElementById('code-1').textContent = code1;
document.getElementById('code-2-1').textContent = code2_1;
document.getElementById('code-2-2').textContent = code2_2;
document.getElementById('code-3').textContent = code3;

hljs.highlightAll();
