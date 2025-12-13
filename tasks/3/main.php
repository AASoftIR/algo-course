<?php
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
            echo "لیست خالی است.\n";
            return;
        }

        $current = $this->head;
        echo "اعداد: ";

        while ($current !== null) {
            echo $current->value . " ";
            $current = $current->next;
        }
        echo "\n";
    }
}

// --- برنامه اصلی ---

$list = new SortedLinkedList();

while (true) {
    echo "\n------ منو ------\n";
    echo "1. درج عدد جدید\n";
    echo "2. نمایش اعداد\n";
    echo "3. خروج\n";
    echo "انتخاب شما: ";

    $choice = trim(fgets(STDIN));

    if ($choice == "1") {
        echo "عدد را وارد کنید: ";
        $num = intval(trim(fgets(STDIN)));
        $list->insert($num);
        echo "عدد با موفقیت درج شد.\n";

    } elseif ($choice == "2") {
        $list->display();

    } elseif ($choice == "3") {
        echo "خروج از برنامه...\n";
        break;

    } else {
        echo "گزینه اشتباه است، دوباره تلاش کنید.\n";
    }
}
