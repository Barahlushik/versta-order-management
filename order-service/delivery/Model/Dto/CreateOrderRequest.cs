using System.ComponentModel.DataAnnotations;

namespace order_service.model.Dto;

public class CreateOrderRequest
{
    [Required, MaxLength(100)]
    public string SenderCity { get; set; } = null!;

    [Required, MaxLength(200)]
    public string SenderAddress { get; set; } = null!;

    [Required, MaxLength(100)]
    public string RecipientCity { get; set; } = null!;

    [Required, MaxLength(200)]
    public string RecipientAddress { get; set; } = null!;

    [Range(0.01, 10_000)]
    public decimal Weight { get; set; }

    [Required]
    public DateTime PickupDate { get; set; }
}