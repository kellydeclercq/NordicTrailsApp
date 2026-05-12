using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NordicTrails.Catalog.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class changetrailentity : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("UPDATE nordictrails_Trails.Trails SET Title = SUBSTRING(Title, 1, 30);");
            migrationBuilder.AlterColumn<string>(
                name: "Title",
                schema: "nordictrails_Trails",
                table: "Trails",
                type: "nvarchar(30)",
                maxLength: 30,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "Title",
                schema: "nordictrails_Trails",
                table: "Trails",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(30)",
                oldMaxLength: 30);
        }
    }
}
