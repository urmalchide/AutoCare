using System;
using System.Collections.Generic;

namespace AutoCare.Models;

public partial class Mechanic
{
    public int MechanicId { get; set; }

    public string FullName { get; set; } = null!;

    public string Phone { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string? Specialization { get; set; }

    public int? ExperienceYears { get; set; }

    public decimal? Salary { get; set; }

    public bool? IsAvailable { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<JobCard> JobCards { get; set; } = new List<JobCard>();
}
