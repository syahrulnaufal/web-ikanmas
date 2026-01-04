<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ListPengurus extends Model
{
    use HasFactory;

    protected $table = 'list_pengurus';

    protected $fillable = [
        'tahun',
        'divisi',
        'nama',
        'foto',
        'perkenalan',
    ];
}
