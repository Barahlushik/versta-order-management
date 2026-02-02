using Mapster;
using order_service.model;
using order_service.model.Dto;

namespace order_service.Mapping;

public class OrderMappingConfig : IRegister
{
    public void Register(TypeAdapterConfig config)
    {
        config.NewConfig<CreateOrderRequest, Order>()
            .Ignore(dest => dest.Id)
            .Ignore(dest => dest.CreatedAt);
        
        config.NewConfig<Order, OrderResponse>();
    }
}