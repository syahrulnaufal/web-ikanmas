<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasFactory;

    // Tambahkan properti $fillable untuk Mass Assignment Protection
    protected $fillable = [
        'user_id',
        'title',
        'content',
        'slug',
    ];

    // menambahkan relasi ke User
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
