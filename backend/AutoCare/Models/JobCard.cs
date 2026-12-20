using System;
using System.Collections.Generic;

namespace AutoCare.Models;

public partial class JobCard
{
    public int JobCardId { get; set; }

    public int BookingId { get; set; }

    public int MechanicId { get; set; }

    public DateTime? StartDate { get; set; }

    public DateTime? EndDate { get; set; }

    public string? WorkDescription { get; set; }

    public decimal PartsCost { get; set; }

    public decimal LaborCost { get; set; }

    public string JobStatus { get; set; } = null!;

    public string? Remarks { get; set; }

    public virtual Booking Booking { get; set; } = null!;

    public virtual ICollection<Invoice> Invoices { get; set; } = new List<Invoice>();

    public virtual Mechanic Mechanic { get; set; } = null!;
}
