<?php

declare(strict_types=1);

namespace Demo;

final class Mailer
{
    private const SUBJECT_PREFIX = '[Demo] ';

    public function send(string $to, string $subject, string $body): bool
    {
        if (filter_var($to, FILTER_VALIDATE_EMAIL) === false) {
            return false;
        }

        return mail($to, self::SUBJECT_PREFIX . str_replace(["\r", "\n"], '', $subject), $body);
    }
}
