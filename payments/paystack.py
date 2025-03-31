from django.conf import settings
import requests

# class Paystack:
#     PAYSTACK_SK = settings.PAYSTACK_SECRET_KEY
#     base_url = "https://api.paystack.co/"

#     def verify_payment(self, ref, *args, **kwargs):
#         path = f'transaction/verify/{ref}'
#         headers = {
#             "Authorization": f"Bearer {self.PAYSTACK_SK}",
#             "Content-Type": "application/json",
#         }
#         url = self.base_url + path
#         response = requests.get(url, headers=headers)

#         if response.status_code == 200:
#             response_data = response.json()
#             return response_data['status'], response_data['data']

#         response_data = response.json()

#         return response_data['status'], response_data['message']




class Paystack:
    PAYSTACK_SK = settings.PAYSTACK_SECRET_KEY
    BASE_URL = "https://api.paystack.co/"

    def __init__(self):
        self.headers = {
            "Authorization": f"Bearer {self.PAYSTACK_SK}",
            "Content-Type": "application/json",
        }

    def initialize_transaction(self, amount, email, callback_url):
        payload = {
            "amount": amount,
            "email": email,
            "callback_url": callback_url,
            "currency": "GHS",
        }
        response = requests.post(
            f"{self.BASE_URL}transaction/initialize", json=payload, headers=self.headers
        )
        return response

    def verify_transaction(self, reference):
        response = requests.get(
            f"{self.BASE_URL}transaction/verify/{reference}", headers=self.headers
        )
        return response

    def resolve_account(self, account_number, code):
        response = requests.get(
            f"{self.BASE_URL}bank/resolve?account_number={account_number}&bank_code={code}",
            headers=self.headers,
        )
        return response
    def verify_payment(self, reference, amount):
            headers = {
                "Authorization": f"Bearer {self.PAYSTACK_SK}",
                "Content-Type": "application/json",
            }
            response = requests.get(self.BASE_URL + f"transaction/verify/{reference}", headers=headers)
            if response.status_code == 200:
                data = response.json()
                if data["data"]["amount"] == amount * 100 and data["data"]["status"] == "success":
                    return True, data
            return False, None