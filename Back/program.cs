using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.FileProviders;
using System.IO;

var builder = WebApplication.CreateBuilder(args);

// Habilitar CORS para cualquier origen (solo desarrollo)
builder.Services.AddCors();

var app = builder.Build();

app.UseCors(policy => policy
    .AllowAnyOrigin()
    .AllowAnyHeader()
    .AllowAnyMethod()
);

// Servir archivos estáticos de wwwroot
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = new PhysicalFileProvider(
        Path.Combine(Directory.GetCurrentDirectory(), "wwwroot")),
    RequestPath = ""
});


app.UseStaticFiles();

app.MapGet("/imagenes-json", async () =>
{
    var jsonPath = Path.Combine(Directory.GetCurrentDirectory(), "imagenes.json");
    var json = await File.ReadAllTextAsync(jsonPath);
    return Results.Content(json, "application/json");
});

app.Run();
