using System.ComponentModel.DataAnnotations;

namespace order_service.model;

public class Order
{
    [Key]
    public Guid Id { get; set; }
    
    [Required]
    [MaxLength(100)]
    public string SenderCity { get; set; } = null!;
    
    [Required]
    [MaxLength(200)]
    public string SenderAddress { get; set; } = null!;
    
    [Required]
    [MaxLength(100)]
    public string RecipientCity { get; set; } = null!;
    
    [Required]
    [MaxLength(200)]
    public string RecipientAddress { get; set; } = null!;
    
    [Required]
    [Range(0.01, 1000000)]
    public decimal Weight { get; set; }
    
    [Required]
    public DateTime PickupDate { get; set; }
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
