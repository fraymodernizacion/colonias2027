<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ColonyAttendance extends Model
{
    use HasFactory;

    protected $fillable = ['attended_on', 'recorded_by'];

    protected function casts(): array
    {
        return ['attended_on' => 'date'];
    }

    public function colonyRegistration(): BelongsTo
    {
        return $this->belongsTo(ColonyRegistration::class);
    }
}
