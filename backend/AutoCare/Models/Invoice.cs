using System;
using System.Collections.Generic;

namespace AutoCare.Models;

public partial class Invoice
{
    public int InvoiceId { get; set; }

    public int JobCardId { get; set; }

    public string InvoiceNumber { get; set; } = null!;

    public DateTime InvoiceDate { get; set; }

    public decimal SubTotal { get; set; }

    public decimal TaxAmount { get; set; }

    public decimal Discount { get; set; }

    public decimal GrandTotal { get; set; }

    public string PaymentStatus { get; set; } = null!;

    public virtual JobCard JobCard { get; set; } = null!;

    public virtual ICollection<Payment> Payments { get; set; } = new List<Payment>();
}
