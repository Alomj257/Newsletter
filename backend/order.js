import axios from "axios";

const KLAVIYO_API_KEY = "pk_7b8d345d43f4a67289c85ffc4e049db535";

async function sendOrderPlacedEvent(order) {
  const payload = {
    data: {
      type: "event",
      attributes: {
        metric: { name: "Order Place" },
        properties: {
          order_id: order.id,
          total_price: order.total,
          items: order.items
        },
        profile: {
          email: order.email,
          first_name: order.name
        },
        time: new Date().toISOString()
      }
    }
  };

  try {
    const response = await axios.post(
      "https://a.klaviyo.com/api/events/",
      payload,
      {
        headers: {
          Authorization: `Klaviyo-API-Key ${KLAVIYO_API_KEY}`,
          "Content-Type": "application/json",
          revision: "2023-02-22"
        }
      }
    );

    console.log("Event sent to Klaviyo");

  } catch (error) {
    console.error("Error sending event:", error.response?.data || error.message);
  }
}

// Example order data
const orderData = {
  id: "ORD123",
  total: 49.99,
  items: [{ name: "Test Product", qty: 1, price: 49.99 }],
  email: "fillupseva@gmail.com",
  name: "Test User"
};

sendOrderPlacedEvent(orderData);
