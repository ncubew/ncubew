import httpx
import os
import logging

logger = logging.getLogger(__name__)

class YocoPaymentService:
    def __init__(self):
        self.api_url = "https://api.yoco.com/v1"
        self.secret_key = os.environ.get("YOCO_SECRET_KEY_TEST", "")

    async def process_payment(
        self,
        token: str,
        amount: int,
        currency: str,
        customer_email: str,
        metadata: dict = None,
    ):
        try:
            async with httpx.AsyncClient() as client:
                payload = {
                    "token": token,
                    "amountInCents": amount,
                    "currency": currency,
                    "metadata": metadata or {},
                }

                if customer_email:
                    payload["metadata"]["customer_email"] = customer_email

                response = await client.post(
                    f"{self.api_url}/charges",
                    json=payload,
                    auth=(self.secret_key, ""),
                    headers={"Accept": "application/json"},
                    timeout=30.0,
                )

                response.raise_for_status()
                result = response.json()

                return {
                    "success": result.get("status") == "succeeded",
                    "transaction_id": result.get("id"),
                    "status": result.get("status"),
                    "response": result,
                }

        except httpx.HTTPStatusError as e:
            logger.error(f"Yoco API error: {e.response.text}")
            return {
                "success": False,
                "error": f"Payment processing failed: {e.response.status_code}",
                "response": e.response.json() if e.response.content else None,
            }
        except httpx.RequestError as e:
            logger.error(f"Request error: {str(e)}")
            return {
                "success": False,
                "error": "Network error during payment processing",
            }
        except Exception as e:
            logger.error(f"Unexpected error: {str(e)}")
            return {"success": False, "error": str(e)}
