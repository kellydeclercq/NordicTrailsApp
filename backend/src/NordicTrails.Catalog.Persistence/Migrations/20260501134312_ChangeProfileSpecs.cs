using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NordicTrails.Catalog.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class ChangeProfileSpecs : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "DisplayRole",
                schema: "nordictrails_Trails",
                table: "UserProfiles",
                newName: "Email");

            migrationBuilder.AddColumn<bool>(
                name: "IsAdmin",
                schema: "nordictrails_Trails",
                table: "UserProfiles",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<bool>(
                name: "IsPayingMember",
                schema: "nordictrails_Trails",
                table: "UserProfiles",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsAdmin",
                schema: "nordictrails_Trails",
                table: "UserProfiles");

            migrationBuilder.DropColumn(
                name: "IsPayingMember",
                schema: "nordictrails_Trails",
                table: "UserProfiles");

            migrationBuilder.RenameColumn(
                name: "Email",
                schema: "nordictrails_Trails",
                table: "UserProfiles",
                newName: "DisplayRole");
        }
    }
}
