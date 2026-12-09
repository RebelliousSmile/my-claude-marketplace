<?php

declare(strict_types=1);

namespace Demo;

final class Order
{
    /** @param list<float> $lines */
    public function __construct(private array $lines)
    {
    }

    public function total(): float
    {
        return array_sum($this->lines) * 1.2;
    }

    public function totalWithShipping(): float
    {
        return array_sum($this->lines) * 1.2 + 5.0;
    }
}
