<?php

// 1. آرایه (Array)
// ساده‌ترین ساختار داده برای ذخیره لیستی از آیتم‌ها
// مثال: ذخیره نمرات دانشجویان
$scores = [10, 15, 20, 18];
echo "نمره اول: " . $scores[0] . "\n";
array_push($scores, 19); // اضافه کردن به انتهای آرایه
echo "تعداد نمرات: " . count($scores) . "\n";


// 2. پشته (Stack)
// ساختار LIFO (آخرین ورودی، اولین خروجی)
// مثال: دکمه بازگشت در مرورگر یا حل مسائل پرانتزگذاری
class Stack {
    private $stack = [];

    public function push($item) {
        array_push($this->stack, $item);
    }

    public function pop() {
        if ($this->isEmpty()) return null;
        return array_pop($this->stack);
    }

    public function isEmpty() {
        return empty($this->stack);
    }
}

$history = new Stack();
$history->push("Page 1");
$history->push("Page 2");
echo "بازگشت از: " . $history->pop() . "\n"; // خروجی: Page 2


// 3. صف (Queue)
// ساختار FIFO (اولین ورودی، اولین خروجی)
// مثال: صف پردازش درخواست‌ها
class Queue {
    private $queue = [];

    public function enqueue($item) {
        array_push($this->queue, $item);
    }

    public function dequeue() {
        if ($this->isEmpty()) return null;
        return array_shift($this->queue);
    }

    public function isEmpty() {
        return empty($this->queue);
    }
}

$printerQueue = new Queue();
$printerQueue->enqueue("Document 1");
$printerQueue->enqueue("Document 2");
echo "چاپ کردن: " . $printerQueue->dequeue() . "\n"; // خروجی: Document 1


// 4. لیست پیوندی (Linked List)
// مجموعه‌ای از گره‌ها که هر کدام به بعدی اشاره می‌کنند
// مثال: پیاده‌سازی لیست‌های پویا که اندازه مشخصی ندارند
class Node {
    public $data;
    public $next;

    public function __construct($data) {
        $this->data = $data;
        $this->next = null;
    }
}

class LinkedList {
    public $head;

    public function insert($data) {
        $newNode = new Node($data);
        if ($this->head === null) {
            $this->head = $newNode;
        } else {
            $current = $this->head;
            while ($current->next !== null) {
                $current = $current->next;
            }
            $current->next = $newNode;
        }
    }
}

$list = new LinkedList();
$list->insert("Task 1");
$list->insert("Task 2");
echo "اولین تسک: " . $list->head->data . "\n";


// 5. جدول درهم‌سازی (Hash Map / Associative Array)
// ذخیره داده‌ها به صورت کلید-مقدار برای دسترسی سریع
// مثال: ذخیره اطلاعات کاربر با شناسه کاربری
$user = [
    "id" => 101,
    "name" => "Ali",
    "role" => "Admin"
];
echo "نام کاربر: " . $user["name"] . "\n";

?>