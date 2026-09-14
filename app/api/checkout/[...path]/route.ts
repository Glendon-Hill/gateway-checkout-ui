import { NextRequest, NextResponse } from "next/server";

import {
  getSimulatedCheckout,
  simulatePayment,
  getSimulationStatus,
} from "@/lib/checkout/simulator";

const ENV = process.env.NEXT_PUBLIC_CHECKOUT_ENV ?? "development";

const VAS_API_URL = process.env.VAS_API_URL;

function isSimulationEnvironment() {
  return ENV === "development" || ENV === "staging";
}

export async function GET(
  request: NextRequest,
  context: {
    params: Promise<{
      path: string[];
    }>;
  },
) {
  const { path } = await context.params;

  if (path.length < 2) {
    return NextResponse.json(
      {
        message: "Invalid checkout request",
      },
      {
        status: 400,
      },
    );
  }

  const reference = path[0];
  const operation = path[1];


  

  /*
   * -----------------------------------------
   * DEVELOPMENT / STAGING
   * -----------------------------------------
   */

  if (isSimulationEnvironment()) {
    if (operation === undefined) {
      return NextResponse.json(getSimulatedCheckout(reference));
    }

    if (operation === "status") {
      return NextResponse.json(getSimulationStatus(reference));
    }
  }

  /*
   * -----------------------------------------
   * PRODUCTION
   * -----------------------------------------
   */

  if (!VAS_API_URL) {
    return NextResponse.json(
      {
        message: "VAS API is not configured",
      },
      {
        status: 500,
      },
    );
  }

  const endpoint =
    operation === "status"
      ? `${VAS_API_URL}/v1/checkout/${reference}/status`
      : `${VAS_API_URL}/v1/checkout/${reference}`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  const data = await response.json();

  return NextResponse.json(data, {
    status: response.status,
  });
}

export async function POST(
  request: NextRequest,
  context: {
    params: Promise<{
      path: string[];
    }>;
  },
) {
  const { path } = await context.params;

  if (path.length < 2) {
    return NextResponse.json(
      {
        message: "Invalid checkout request",
      },
      {
        status: 400,
      },
    );
  }

  const reference = path[0];
  const operation = path[1];

  if (operation !== "pay") {
    return NextResponse.json(
      {
        message: "Unsupported operation",
      },
      {
        status: 404,
      },
    );
  }

  const body = await request.json();

  const phoneNumber = body.phoneNumber;

  if (!phoneNumber) {
    return NextResponse.json(
      {
        message: "Phone number is required",
      },
      {
        status: 400,
      },
    );
  }

  /*
   * -----------------------------------------
   * DEVELOPMENT / STAGING
   * -----------------------------------------
   */

  if (isSimulationEnvironment()) {
    /*
     * You can change this later to an HTTP
     * header/query parameter if you want.
     */

    const simulationResult = body.simulationResult ?? "success";

    const result = simulationResult === "failure" ? "failure" : "success";

    const response = await simulatePayment(reference, phoneNumber, result);

    return NextResponse.json(response);
  }

  /*
   * -----------------------------------------
   * PRODUCTION
   * -----------------------------------------
   */

  if (!VAS_API_URL) {
    return NextResponse.json(
      {
        message: "VAS API is not configured",
      },
      {
        status: 500,
      },
    );
  }

  const response = await fetch(`${VAS_API_URL}/v1/checkout/${reference}/pay`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      phoneNumber,
    }),
  });

  const data = await response.json();

  return NextResponse.json(data, {
    status: response.status,
  });
}
