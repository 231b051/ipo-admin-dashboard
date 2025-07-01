from django.db import models

class IPO(models.Model):
    STATUS_UPCOMING = 'Upcoming'
    STATUS_OPEN = 'Open'
    STATUS_CLOSED = 'Closed'
    STATUS_LISTED = 'Listed'

    STATUS_CHOICES = [
        (STATUS_UPCOMING, 'Upcoming'),
        (STATUS_OPEN, 'Open'),
        (STATUS_CLOSED, 'Closed'),
        (STATUS_LISTED, 'Listed'),
    ]

    company_name = models.CharField(max_length=100)
    issue_price = models.DecimalField(max_digits=10, decimal_places=2)
    open_date = models.DateField()
    close_date = models.DateField()
    listing_date = models.DateField()
    sector = models.CharField(max_length=100, default='General')
    status = models.CharField(max_length=50, choices=STATUS_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "IPO"
        verbose_name_plural = "IPOs"
        ordering = ['-created_at']

    def __str__(self):
        return self.company_name
