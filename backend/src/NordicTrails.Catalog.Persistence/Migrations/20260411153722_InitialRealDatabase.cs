using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NordicTrails.Catalog.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class InitialRealDatabase : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "nordictrails_Trails");

            migrationBuilder.CreateTable(
                name: "UserProfiles",
                schema: "nordictrails_Trails",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    DisplayName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DisplayRole = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserProfiles", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "CampingSpots",
                schema: "nordictrails_Trails",
                columns: table => new
                {
                    CampingSpotId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    AddressStreet = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AddressHouseNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AddressPostalCode = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TelephoneNumberCamping = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Latitude = table.Column<double>(type: "float", nullable: false),
                    Longitude = table.Column<double>(type: "float", nullable: false),
                    CampingType = table.Column<int>(type: "int", nullable: false),
                    PhotoIds = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedByUserId = table.Column<string>(type: "nvarchar(450)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CampingSpots", x => x.CampingSpotId);
                    table.ForeignKey(
                        name: "FK_CampingSpots_UserProfiles_CreatedByUserId",
                        column: x => x.CreatedByUserId,
                        principalSchema: "nordictrails_Trails",
                        principalTable: "UserProfiles",
                        principalColumn: "UserId",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "Trails",
                schema: "nordictrails_Trails",
                columns: table => new
                {
                    TrailId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ShortDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DistanceInKm = table.Column<double>(type: "float", nullable: false),
                    Difficulty = table.Column<int>(type: "int", nullable: false),
                    GpxBlobName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PicturesBlobNames = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedByUserId = table.Column<string>(type: "nvarchar(450)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Trails", x => x.TrailId);
                    table.ForeignKey(
                        name: "FK_Trails_UserProfiles_CreatedByUserId",
                        column: x => x.CreatedByUserId,
                        principalSchema: "nordictrails_Trails",
                        principalTable: "UserProfiles",
                        principalColumn: "UserId",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "CampingSpotEntityTrailEntity",
                schema: "nordictrails_Trails",
                columns: table => new
                {
                    CampingSpotsCampingSpotId = table.Column<int>(type: "int", nullable: false),
                    TrailsTrailId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CampingSpotEntityTrailEntity", x => new { x.CampingSpotsCampingSpotId, x.TrailsTrailId });
                    table.ForeignKey(
                        name: "FK_CampingSpotEntityTrailEntity_CampingSpots_CampingSpotsCampingSpotId",
                        column: x => x.CampingSpotsCampingSpotId,
                        principalSchema: "nordictrails_Trails",
                        principalTable: "CampingSpots",
                        principalColumn: "CampingSpotId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_CampingSpotEntityTrailEntity_Trails_TrailsTrailId",
                        column: x => x.TrailsTrailId,
                        principalSchema: "nordictrails_Trails",
                        principalTable: "Trails",
                        principalColumn: "TrailId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CampingSpotEntityTrailEntity_TrailsTrailId",
                schema: "nordictrails_Trails",
                table: "CampingSpotEntityTrailEntity",
                column: "TrailsTrailId");

            migrationBuilder.CreateIndex(
                name: "IX_CampingSpots_CreatedByUserId",
                schema: "nordictrails_Trails",
                table: "CampingSpots",
                column: "CreatedByUserId");

            migrationBuilder.CreateIndex(
                name: "IX_Trails_CreatedByUserId",
                schema: "nordictrails_Trails",
                table: "Trails",
                column: "CreatedByUserId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CampingSpotEntityTrailEntity",
                schema: "nordictrails_Trails");

            migrationBuilder.DropTable(
                name: "CampingSpots",
                schema: "nordictrails_Trails");

            migrationBuilder.DropTable(
                name: "Trails",
                schema: "nordictrails_Trails");

            migrationBuilder.DropTable(
                name: "UserProfiles",
                schema: "nordictrails_Trails");
        }
    }
}
