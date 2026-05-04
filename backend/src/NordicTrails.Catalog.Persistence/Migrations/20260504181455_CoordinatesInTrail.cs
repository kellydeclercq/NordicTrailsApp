using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NordicTrails.Catalog.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class CoordinatesInTrail : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "Latitude",
                schema: "nordictrails_Trails",
                table: "Trails",
                type: "decimal(9,6)",
                precision: 9,
                scale: 6,
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<decimal>(
                name: "Longitude",
                schema: "nordictrails_Trails",
                table: "Trails",
                type: "decimal(9,6)",
                precision: 9,
                scale: 6,
                nullable: false,
                defaultValue: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Latitude",
                schema: "nordictrails_Trails",
                table: "Trails");

            migrationBuilder.DropColumn(
                name: "Longitude",
                schema: "nordictrails_Trails",
                table: "Trails");
        }
    }
}
