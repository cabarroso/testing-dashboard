const headers = {
  Accept: "application/vnd.github+json",
  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
};

export async function triggerWorkflow(suite: string) {
  const url = `https://api.github.com/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/actions/workflows/${process.env.GITHUB_WORKFLOW_ID}/dispatches`;

  console.log("GitHub URL:", url);

  const response = await fetch(
    `https://api.github.com/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/actions/workflows/${process.env.GITHUB_WORKFLOW_ID}/dispatches`,
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        ref: "main",
        inputs: {
          suite,
        },
      }),
    },
  );

  const text = await response.text();

  console.log("GitHub Status:", response.status);
  console.log("GitHub Response:", text);

  return {
    ok: response.ok,
    status: response.status,
    text,
  };
}

export async function getWorkflowRuns() {
  const url = `https://api.github.com/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/actions/workflows/${process.env.GITHUB_WORKFLOW_ID}/dispatches`;

  console.log("GitHub URL:", url);

  const response = await fetch(
    `https://api.github.com/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/actions/runs`,
    {
      headers,
    },
  );

  return response.json();
}
