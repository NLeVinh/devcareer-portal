namespace DevCareer.Api.Configuration;

public static class ModuleServiceRegistration
{
    public static IServiceCollection AddApplicationModules(this IServiceCollection services, IConfiguration configuration)
    {
        return services;
    }
}
