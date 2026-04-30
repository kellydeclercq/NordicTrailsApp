using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace NordicTrails.Catalog.Domain.Model;

public class TrailDocument(Trail trail, List<byte[]> pictures) : IDocument
{
    public void Compose(IDocumentContainer container)
    {
        container.Page(page =>
        {
            
            page.Size(PageSizes.A4);
            page.Margin(2, Unit.Centimetre);
            page.PageColor(Colors.White);
            page.DefaultTextStyle(x => x.FontSize(11).FontFamily(Fonts.Arial));

           
            page.Header().Element(ComposeHeader);
            page.Content().Element(ComposeContent);
            page.Footer().Element(ComposeFooter);
        });
    }

    private void ComposeHeader(IContainer container)
    {
        container.Row(row =>
        {
            row.RelativeItem().Column(column =>
            {
                column.Item().Text("NordicTrails - Trail Guide").FontSize(12).FontColor(Colors.Grey.Darken2);
                column.Item().Text(trail.Title).FontSize(28).SemiBold().FontColor(Colors.Green.Darken2);
            });
            
        });
    }

    private void ComposeContent(IContainer container)
    {
        container.PaddingVertical(1, Unit.Centimetre).Column(column =>
        {
            
            if (pictures.Any())
            {
                column.Item()
                    .PaddingBottom(15)
                    .Height(300) 
                    .Image(pictures.First())
                    .FitArea();  
            }

           
            column.Item().PaddingBottom(15).Background(Colors.Grey.Lighten4).Padding(10).Row(row =>
            {
                row.RelativeItem().Text($"Distance: {trail.DistanceInKm} km").Bold();
                row.RelativeItem().Text($"Difficulty: {trail.Difficulty}").Bold();
            });

            
            column.Item().PaddingBottom(5).Text("About this trail").FontSize(16).SemiBold();
            column.Item().PaddingBottom(15).Text(trail.ShortDescription);

         
            if ( trail.CampingSpots.Count != 0)
            {
                column.Item().PaddingBottom(5).Text("Recommended Camping Spots").FontSize(16).SemiBold();
                
                column.Item().PaddingBottom(15).Table(table =>
                {
                    table.ColumnsDefinition(columns =>
                    {
                        columns.RelativeColumn(); 
                        columns.RelativeColumn(); 
                    });

                    table.Header(header =>
                    {
                        header.Cell().BorderBottom(1).BorderColor(Colors.Grey.Lighten2).PaddingBottom(5).Text("Name").SemiBold();
                        header.Cell().BorderBottom(1).BorderColor(Colors.Grey.Lighten2).PaddingBottom(5).Text("Description").SemiBold();
                    });

                   
                    foreach (var spot in trail.CampingSpots)
                    {
                        table.Cell().PaddingVertical(2).Text(spot.Name); 
    
                        table.Cell().PaddingVertical(2).Text(text => 
                        {
                            text.Span($"{spot.Description}\n");
                            
                            text.Span($"{spot.AddressStreet} {spot.AddressHouseNumber}, {spot.AddressPostalCode}\n")
                                .FontSize(10)
                                .FontColor(Colors.Grey.Medium);

                            text.Span($"GPS: {spot.Latitude}, {spot.Longitude} ")
                                .FontSize(9)
                                .FontColor(Colors.Blue.Darken2);
                        });
                    }
                });
            }
        });
    }

    private void ComposeFooter(IContainer container)
    {
        container.AlignCenter().Text(x =>
        {
            x.Span("Generated on: ").FontColor(Colors.Grey.Medium);
            x.Span($"{DateTime.Now:dd-MM-yyyy} | ").FontColor(Colors.Grey.Medium);
            x.Span("Page ");
            x.CurrentPageNumber();
            x.Span(" of ");
            x.TotalPages();
        });
    }
}