import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon';

const BASE = 'https://restful-booker.herokuapp.com';

test('Q1 - POST /booking Dynamic API Request Body', async ({ request }) => {

  // 1. Generate dynamic first name and last name using Faker
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  // 2. Generate random total price between 100 and 10000
  const totalPrice = faker.number.int({ min: 100, max: 10000 });

  // 3. Generate check-in date dynamically using current date
  const checkin = DateTime.now().toFormat('yyyy-MM-dd');

  // 4. Generate checkout date as one day after check-in using Luxon
  const checkout = DateTime.now().plus({ days: 1 }).toFormat('yyyy-MM-dd');

  // 5. Create API request body using generated values
  const payload = {
    firstname: firstName,
    lastname: lastName,
    totalprice: totalPrice,
    depositpaid: true,
    bookingdates: {
      checkin: checkin,
      checkout: checkout
    },
    additionalneeds: 'super bowls'
  };

  // 6. Send POST request to /booking using Playwright request fixture
  const response = await request.post(`${BASE}/booking`, {
    data: payload
  });

  // 7. Validate response status code as 200
  expect(response.status()).toBe(200);

  const body = await response.json();

  // 8. Validate response matches generated values
  expect(body).toHaveProperty('bookingid');
  expect(body.booking.firstname).toBe(firstName);
  expect(body.booking.lastname).toBe(lastName);
  expect(body.booking.totalprice).toBe(totalPrice);
  expect(body.booking.bookingdates.checkin).toBe(checkin);
  expect(body.booking.bookingdates.checkout).toBe(checkout);
  expect(body.booking.additionalneeds).toBe('super bowls');
});
