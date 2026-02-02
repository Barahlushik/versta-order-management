using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using order_service.model;

namespace order_service.Data.Configurations;

public class OrderConfiguration : IEntityTypeConfiguration<Order>
{
    public void Configure(EntityTypeBuilder<Order> entity)
    {
        entity.ToTable("orders");

        entity.HasKey(o => o.Id);

        entity.Property(o => o.Id)
            .HasColumnType("uuid")
            .HasDefaultValueSql("gen_random_uuid()")
            .ValueGeneratedOnAdd();

        entity.Property(o => o.SenderCity)
            .IsRequired()
            .HasMaxLength(100);

        entity.Property(o => o.SenderAddress)
            .IsRequired()
            .HasMaxLength(200);

        entity.Property(o => o.RecipientCity)
            .IsRequired()
            .HasMaxLength(100);

        entity.Property(o => o.RecipientAddress)
            .IsRequired()
            .HasMaxLength(200);

        entity.Property(o => o.Weight)
            .IsRequired()
            .HasColumnType("numeric");

        entity.Property(o => o.PickupDate)
            .IsRequired()
            .HasColumnType("date");

        entity.Property(o => o.CreatedAt)
            .IsRequired()
            .HasColumnType("timestamp with time zone")
            .HasDefaultValueSql("now()");
    }
}