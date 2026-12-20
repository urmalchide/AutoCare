using System;
using System.Collections.Generic;

namespace AutoCare.Models;

public partial class Booking
{
    public int BookingId { get; set; }

    public int VehicleId { get; set; }

    public int ServiceId { get; set; }

    public DateTime BookingDate { get; set; }

    public string BookingStatus { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

    public virtual JobCard? JobCard { get; set; }

    public virtual Service Service { get; set; } = null!;

    public virtual Vehicle Vehicle { get; set; } = null!;
}
