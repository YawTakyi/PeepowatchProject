# middleware.py

from datetime import datetime
from django.conf import settings
from django.contrib.auth import logout
from django.utils.deprecation import MiddlewareMixin

class SessionTimeoutMiddleware(MiddlewareMixin):
    def process_request(self, request):
        if request.user.is_authenticated:
            current_time = datetime.now()
            last_activity = request.session.get('last_activity')

            if last_activity:
                elapsed_time = (current_time - last_activity).total_seconds()
                if elapsed_time > settings.SESSION_COOKIE_AGE:
                    logout(request)
            request.session['last_activity'] = current_time
