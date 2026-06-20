# LangChain-Style Tool

Use the validation endpoint as the first LangChain tool because it has no payment or mailing side effect.

```js
import { tool } from "@langchain/core/tools"
import { z } from "zod"

export const validatePhysicalMail = tool(
  async (payload) => {
    const response = await fetch("https://postalform.com/api/machine/orders/validate", {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json"
      },
      body: JSON.stringify(payload)
    })

    return await response.json()
  },
  {
    name: "validate_physical_mail",
    description: "Validate and quote a PostalForm physical-mail payload without sending mail.",
    schema: z.object({
      request_id: z.string(),
      buyer_name: z.string(),
      buyer_email: z.string().email(),
      letter: z.object({
        title: z.string().optional(),
        body: z.string(),
        format: z.enum(["text", "html", "markdown", "rtf"]).default("text")
      })
    }).passthrough()
  }
)
```

Keep paid machine-order submission in a separate owner-approved tool with external spend controls.
