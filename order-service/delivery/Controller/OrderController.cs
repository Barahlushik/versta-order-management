using Mapster;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using order_service.Data;
using order_service.model;
using order_service.model.Dto;

namespace order_service.Controller;

[ApiController]
[Route("api/v1/orders")]
public class OrderController : ControllerBase
{
    private readonly AppDbContext _db;

    public OrderController(AppDbContext db)
    {
        _db = db;
    }

    
    /// <summary>
    /// Создать новый заказ
    /// </summary>
    /// <remarks>
    /// Создаёт заказ на доставку с указанием отправителя, получателя,
    /// веса груза и даты забора.
    ///
    /// Пример запроса:
    ///
    ///     POST /api/v1/orders
    ///     {
    ///       "senderCity": "Москва",
    ///       "senderAddress": "ул Богдана Хмельницкого, д 28",
    ///       "recipientCity": "Москва",
    ///       "recipientAddress": "ул Тверская, д 1",
    ///       "weight": 10.5,
    ///       "pickupDate": "2026-02-01"
    ///     }
    ///
    /// </remarks>
    /// <param name="request">Данные для создания заказа</param>
    /// <response code="201">Заказ успешно создан</response>
    /// <response code="400">Ошибка валидации входных данных</response>
    [HttpPost]
    [ProducesResponseType(typeof(OrderResponse), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<OrderResponse>> Create([FromBody] CreateOrderRequest request)
    {
        var order = request.Adapt<Order>();

        _db.Orders.Add(order);
        await _db.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetById),
            new { id = order.Id },
            order.Adapt<OrderResponse>()
        );
    }

    /// <summary>
    /// Получить список всех заказов
    /// </summary>
    /// <remarks>
    /// Возвращает список заказов, отсортированных
    /// по дате создания (сначала новые).
    /// </remarks>
    /// <response code="200">Список заказов</response>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<OrderResponse>>> GetAll()
    {
        var orders = await _db.Orders
            .OrderByDescending(o => o.CreatedAt)
            .Select(o => o.Adapt<OrderResponse>())
            .ToListAsync();

        return Ok(orders);
    }

    /// <summary>
    /// Получить заказ по идентификатору
    /// </summary>
    /// <param name="id">UUID заказа</param>
    /// <response code="200">Заказ найден</response>
    /// <response code="404">Заказ не найден</response>
    [HttpGet("{id:guid}")]
    [ProducesResponseType(typeof(OrderResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<OrderResponse>> GetById(Guid id)
    {
        var order = await _db.Orders.FindAsync(id);

        if (order == null)
            return NotFound();

        return Ok(order.Adapt<OrderResponse>());
    }
}