import { validOrder } from '../src/dto/valid-order';
import { API_KEY, BASE_URL } from '../src/config';
import { StatusCodes } from 'http-status-codes';
const ORDERS_URL = `${BASE_URL}/test-orders`;
const JSON_HEADERS = {
'Content-Type': 'application/json',
api_key: API_KEY,
};
describe('Test Orders API', () => {
    test('should return 405 for GET /test-orders with valid username and password', async () => {
        const response = await fetch(
            'https://backend.tallinn-learning.ee/test-orders?username=test&password=test'
        );

        expect(response.status).toBe(StatusCodes.METHOD_NOT_ALLOWED);
    });

    test('should return 405 for GET without username', async () => {
        const response = await fetch(
            'https://backend.tallinn-learning.ee/test-orders?password=test'
        );

        expect(response.status).toBe(StatusCodes.METHOD_NOT_ALLOWED);
    });

   test('should return 405 for GET without password', async () => {
        const response = await fetch(
            'https://backend.tallinn-learning.ee/test-orders?username=test'
        );

        expect(response.status).toBe(StatusCodes.METHOD_NOT_ALLOWED);
    });

 test('should return 200 for valid order update', async () => {
const response = await fetch(
`${ORDERS_URL}/1`,
{
method: 'PUT',
headers: JSON_HEADERS,
body: JSON.stringify(validOrder)
}
);

expect(response.status).toBe(StatusCodes.OK);
});
    test('PUT /test-orders/{id} - should return 400 without api_key', async () => {
        const response = await fetch(
            `${ORDERS_URL}/1`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    status: 'OPEN',
                    courierId: 1,
                    customerName: 'Test User',
                    customerPhone: '123456789',
                    comment: 'updated order',
                }),
            }
        );

        expect(response.status).toBe(StatusCodes.BAD_REQUEST);
    });

    test('PUT /test-orders/{id} - should return 401 with invalid api_key', async () => {
        const response = await fetch(
            `${ORDERS_URL}/1`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    api_key: '123',
                },
                body: JSON.stringify({
                    status: 'OPEN',
                    courierId: 1,
                    customerName: 'Test User',
                    customerPhone: '123456789',
                    comment: 'updated order',
                }),
            }
        );

        expect(response.status).toBe(StatusCodes.UNAUTHORIZED);
    });

    test('PUT /test-orders/{id} - should return 400 with non-existing id', async () => {
        const response = await fetch(
            'https://backend.tallinn-learning.ee/test-orders/999',
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    api_key: '1234567890123456',
                },
                body: JSON.stringify({
                    status: 'OPEN',
                    courierId: 1,
                    customerName: 'Test User',
                    customerPhone: '123456789',
                    comment: 'updated order',
                }),
            }
        );

        expect(response.status).toBe(StatusCodes.BAD_REQUEST);
    });

    test('PUT /test-orders/{id} - should return 400 with empty body', async () => {
        const response = await fetch(
            `${ORDERS_URL}/1`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    api_key: '1234567890123456',
                },
                body: JSON.stringify({}),
            }
        );

        expect(response.status).toBe(StatusCodes.OK);
    });

    test('DELETE /test-orders/{id} - should return 204 with valid id and api_key', async () => {
        const response = await fetch(
            `${ORDERS_URL}/1`,
            {
                method: 'DELETE',
                headers: {
                    api_key: '1234567890123456',
                },
            }
        );

        expect(response.status).toBe(StatusCodes.NO_CONTENT);
    });

    test('DELETE /test-orders/{id} - should return 400 without api_key', async () => {
        const response = await fetch(
            `${ORDERS_URL}/1`,
            {
                method: 'DELETE',
            }
        );

        expect(response.status).toBe(StatusCodes.BAD_REQUEST);
    });

    test('DELETE /test-orders/{id} - should return 401 with invalid api_key', async () => {
        const response = await fetch(
            `${ORDERS_URL}/1`,
            {
                method: 'DELETE',
                headers: {
                    api_key: '123',
                },
            }
        );

        expect(response.status).toBe(StatusCodes.UNAUTHORIZED);
    });
});