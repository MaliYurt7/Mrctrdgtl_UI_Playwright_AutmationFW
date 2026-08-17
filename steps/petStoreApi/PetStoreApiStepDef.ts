import { Given, Then, When } from "@cucumber/cucumber";
import { expect, request } from "@playwright/test";

let petStoreBaseUrl = "";
let createdPetId = 0;
let lastResponse: any;
let lastResponseBody: any;

const createPetPayload = {
  id: 123456,
  category: { id: 1, name: "Kangal" },
  name: "KARABAS",
  photoUrls: ["string"],
  tags: [{ id: 1, name: "Kangal" }],
  status: "pending",
};

const updatePetPayload = {
  id: 123456,
  category: { id: 1, name: "Kangal" },
  name: "KARABAS",
  photoUrls: ["string"],
  tags: [{ id: 1, name: "Kangal" }],
  status: "available",
};

async function sendPetStoreRequest(method: string, endpoint: string, body?: unknown) {
  const apiContext = await request.newContext();

  const response = await apiContext.fetch(`${petStoreBaseUrl}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    data: body ? JSON.stringify(body) : undefined,
  });

  const responseBody = await response.json().catch(() => null);
  await apiContext.dispose();

  return { response, responseBody };
}

Given("PetStore API base URL is {string}", async function (baseUrl: string) {
  petStoreBaseUrl = baseUrl;
});

When(
  "user sends POST request to {string} with valid pet payload",
  async function (endpoint: string) {
    const { response, responseBody } = await sendPetStoreRequest(
      "POST",
      endpoint,
      createPetPayload,
    );

    expect(response.status()).toBe(200);
    createdPetId = Number(responseBody?.id ?? 0);
    expect(createdPetId).toBe(123456);

    lastResponse = response;
    lastResponseBody = responseBody;
  },
);

Then("the following response expected", async function (dataTable) {
  const expected = dataTable.rowsHash();

  expect(lastResponse.status()).toBe(Number(expected.responseStatusCode));
  expect(lastResponseBody?.id).toBe(Number(expected.id));
  expect(lastResponseBody?.status).toBe(expected.status);
  expect(lastResponseBody?.category?.name).toBe(expected.categoryName);
  expect(lastResponse.headers()["server"]).toBe(expected.headerServer);
});

When(
  "user sends PUT request to {string} with update pet payload",
  async function (endpoint: string) {
    const { response, responseBody } = await sendPetStoreRequest(
      "PUT",
      endpoint,
      updatePetPayload,
    );

    expect(response.status()).toBe(200);
    expect(responseBody?.id).toBe(123456);
    expect(responseBody?.status).toBe("available");

    lastResponse = response;
    lastResponseBody = responseBody;
  },
);

Then("the following response expected for PUT method", async function (dataTable) {
  const expected = dataTable.rowsHash();

  expect(lastResponse.status()).toBe(Number(expected.responseStatusCode));
  expect(lastResponseBody?.id).toBe(Number(expected.id));
  expect(lastResponseBody?.status).toBe(expected.status);
  expect(lastResponseBody?.category?.name).toBe(expected.categoryName);
  expect(lastResponse.headers()["server"]).toBe(expected.headerServer);
  expect(lastResponse.headers()["access-control-allow-methods"]).toBe(
    expected.AccessControlAllowMethods,
  );
});

When(
  "user sends GET request to {string} with created pet id",
  async function (endpoint: string) {
    const { response, responseBody } = await sendPetStoreRequest(
      "GET",
      `/pet/${createdPetId}`,
    );

    expect(response.status()).toBe(200);
    expect(responseBody?.id).toBe(123456);
    expect(responseBody?.status).toBe("available");

    lastResponse = response;
    lastResponseBody = responseBody;
  },
);

Then("the following response expected for GET method", async function (dataTable) {
  const expected = dataTable.rowsHash();

  expect(lastResponse.status()).toBe(Number(expected.responseStatusCode));
  expect(lastResponseBody?.id).toBe(Number(expected.id));
  expect(lastResponseBody?.status).toBe(expected.status);
  expect(lastResponseBody?.category?.name).toBe(expected.categoryName);
  expect(lastResponseBody?.name).toBe(expected.name);
  expect(lastResponse.headers()["server"]).toBe(expected.headerServer);
  expect(lastResponse.headers()["access-control-allow-headers"]).toBe(
    expected.AccessControlAllowHeaders,
  );
});

When(
  "user sends DELETE request to {string} with created pet id",
  async function (endpoint: string) {
    const { response, responseBody } = await sendPetStoreRequest(
      "DELETE",
      `/pet/${createdPetId}`,
    );

    expect(response.status()).toBe(200);
    expect(responseBody?.message).toBe(String(createdPetId));

    lastResponse = response;
    lastResponseBody = responseBody;
  },
);

Then(
  "the following response expected for Delete method",
  async function (dataTable) {
    const expected = dataTable.rowsHash();

    expect(lastResponse.status()).toBe(Number(expected.responseStatusCode));
    expect(lastResponseBody?.code).toBe(Number(expected.code));
    expect(lastResponseBody?.type).toBe(expected.type);
    expect(lastResponseBody?.message).toBe(expected.message);
    expect(lastResponse.headers()["content-type"]).toContain(expected.contentType);
    expect(lastResponse.headers()["access-control-allow-headers"]).toBe(
      expected.AccessControlAllowHeaders,
    );
  },
);

When(
  "user sends GET request to {string} with created pet id again",
  async function (endpoint: string) {
    const { response, responseBody } = await sendPetStoreRequest(
      "GET",
      `/pet/${createdPetId}`,
    );

    expect(response.status()).toBe(404);
    expect(responseBody?.code).toBe(1);
    expect(responseBody?.type).toBe("error");
    expect(responseBody?.message).toBe("Pet not found");

    lastResponse = response;
    lastResponseBody = responseBody;
  },
);

Then(
  "the following response expected for new Get method call",
  async function (dataTable) {
    const expected = dataTable.rowsHash();

    expect(lastResponse.status()).toBe(Number(expected.responseStatusCode));
    expect(lastResponseBody?.code).toBe(Number(expected.code));
    expect(lastResponseBody?.type).toBe(expected.type);
    expect(lastResponseBody?.message).toBe(expected.message);
    expect(lastResponse.headers()["server"]).toBe(expected.server);
    expect(lastResponse.headers()["content-type"]).toContain(expected.contentType);
  },
);
