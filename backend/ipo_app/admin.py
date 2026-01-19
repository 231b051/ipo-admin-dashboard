from django.contrib import admin
from .models import IPO

class IPOAdmin(admin.ModelAdmin):
    list_display = ('company_name', 'issue_price', 'status', 'open_date', 'close_date', 'listing_date', 'sector')
    search_fields = ('company_name', 'sector')

admin.site.register(IPO, IPOAdmin)
