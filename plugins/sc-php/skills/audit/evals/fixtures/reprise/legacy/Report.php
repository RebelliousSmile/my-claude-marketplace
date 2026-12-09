<?php

class Report
{
    public function render($rows)
    {
        $out = '';
        foreach ($rows as $r) {
            $out .= '<tr><td>' . $r['name'] . '</td></tr>';
        }
        return $out;
    }
}
