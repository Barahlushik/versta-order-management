namespace order_service.model.Dto;

public class OrderResponse
{
    public Guid Id { get; set; }
    
    public string SenderCity { get; set; } = null!;
    
    public string SenderAddress { get; set; } = null!;
    
    public string RecipientCity { get; set; } = null!;
    
    public string RecipientAddress { get; set; } = null!;
    
    public decimal Weight { get; set; }
    
    public DateTime PickupDate { get; set; }
    
    public DateTime CreatedAt { get; set; }
}
