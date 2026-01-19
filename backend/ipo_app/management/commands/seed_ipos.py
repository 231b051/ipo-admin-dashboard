from django.core.management.base import BaseCommand
from ipo_app.models import IPO
from django.utils import timezone

class Command(BaseCommand):
    help = 'Seed dummy IPO data'

    def handle(self, *args, **kwargs):
        IPO.objects.all().delete()  # Optional: clears old data

        IPO.objects.create(
            company_name="Bluestock Fintech",
            issue_price=194.0,
            open_date="2025-07-01",
            close_date="2025-07-05",
            listing_date="2025-07-10",
            status="Upcoming",
            created_at=timezone.now()
        )

        IPO.objects.create(
            company_name="TATA",
            issue_price=150.5,
            open_date="2025-06-20",
            close_date="2025-06-25",
            listing_date="2025-06-30",
            status="Open",
            created_at=timezone.now()
        )

        IPO.objects.create(
            company_name="LAWFIRM",
            issue_price=300.0,
            open_date="2025-05-01",
            close_date="2025-05-05",
            listing_date="2025-05-10",
            status="Closed",
            created_at=timezone.now()
        )

        self.stdout.write(self.style.SUCCESS("✅ Dummy IPOs seeded successfully."))
