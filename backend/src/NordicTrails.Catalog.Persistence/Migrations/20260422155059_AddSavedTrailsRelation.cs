using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NordicTrails.Catalog.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddSavedTrailsRelation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "TrailEntityUserProfileEntity",
                schema: "nordictrails_Trails",
                columns: table => new
                {
                    SavedByUsersId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    SavedTrailsTrailId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TrailEntityUserProfileEntity", x => new { x.SavedByUsersId, x.SavedTrailsTrailId });
                    table.ForeignKey(
                        name: "FK_TrailEntityUserProfileEntity_Trails_SavedTrailsTrailId",
                        column: x => x.SavedTrailsTrailId,
                        principalSchema: "nordictrails_Trails",
                        principalTable: "Trails",
                        principalColumn: "TrailId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TrailEntityUserProfileEntity_UserProfiles_SavedByUsersId",
                        column: x => x.SavedByUsersId,
                        principalSchema: "nordictrails_Trails",
                        principalTable: "UserProfiles",
                        principalColumn: "UserId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_TrailEntityUserProfileEntity_SavedTrailsTrailId",
                schema: "nordictrails_Trails",
                table: "TrailEntityUserProfileEntity",
                column: "SavedTrailsTrailId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "TrailEntityUserProfileEntity",
                schema: "nordictrails_Trails");
        }
    }
}
