export interface PullRequest {
  number: number;
  title: string;
}

export interface ContributedRepo {
  repo: string;
  stars?: string;
  prs: PullRequest[];
}

export interface ContributionGroup {
  name: string;
  repos: ContributedRepo[];
}

/** Merged pull requests in repositories owned by other people. Snapshot: 28 December 2026. */
export const contributionGroups: ContributionGroup[] = [
  {
    name: 'Microsoft and Azure',
    repos: [
      {
        repo: 'Azure/azure-sdk-for-js',
        stars: '2.3k',
        prs: [
          { number: 40930, title: 'Preserve the Unix epoch during timestamp deserialization' },
          { number: 40928, title: 'Preserve present nullable scalar response bodies' },
          { number: 40923, title: 'Fix abort listener lifecycle for synchronous promise builders' },
          { number: 40921, title: 'Preserve equals signs in existing query parameter values' },
          { number: 40919, title: 'Preserve repeated empty and CDATA child elements in browsers' },
          { number: 40916, title: 'Preserve leading BOM characters in UTF-8 byte conversion' },
          { number: 40914, title: 'Preserve embedded BOM characters in SSE fields' },
        ],
      },
      {
        repo: 'microsoft/vscode-languageserver-node',
        stars: '1.8k',
        prs: [
          { number: 1954, title: 'Preserve JSON-RPC error subclass prototypes' },
          { number: 1953, title: 'Wait for thenables before releasing semaphore slots' },
          { number: 1952, title: 'Keep cancellation token source cancellation idempotent' },
          { number: 1951, title: 'Reject malformed Content-Length header values' },
          { number: 1949, title: 'Preserve falsy response values in JSON-RPC traces' },
          { number: 1947, title: 'Fix zero-parameter notification serialization' },
        ],
      },
      {
        repo: 'microsoft/kiota-typescript',
        prs: [
          { number: 2257, title: 'Trim content types before factory lookup' },
          { number: 2255, title: 'Propagate parse callbacks to child nodes' },
          { number: 2254, title: 'Return correct backing-store enumeration results' },
          { number: 2253, title: 'Decode unknown object field values' },
          { number: 2251, title: 'Preserve browser byte array values' },
          { number: 2249, title: 'Use backoff for unparseable Retry-After values' },
        ],
      },
      {
        repo: 'microsoft/kiota-python',
        prs: [
          { number: 941, title: 'Trim registry media types before lookup' },
          { number: 939, title: 'Enumerate stored list values' },
          { number: 936, title: 'Reject booleans in numeric getters' },
          { number: 932, title: 'Tolerate subscribers removed during notification' },
          { number: 930, title: 'Preserve whitespace in parsed field values' },
        ],
      },
      {
        repo: 'microsoft/vscode-markdown-languageservice',
        prs: [
          { number: 283, title: 'Use opening tag ranges for HTML id references and rename' },
          { number: 280, title: 'Fix fragment ranges in angle-bracket reference definitions' },
          { number: 279, title: 'Fix link title ranges when title text appears earlier' },
        ],
      },
      {
        repo: 'microsoft/fast',
        stars: '9.7k',
        prs: [
          { number: 7658, title: 'Support f-children element filters' },
          { number: 7629, title: 'Ignore stale observer map array notifications' },
        ],
      },
      {
        repo: 'microsoft/vscode-eslint',
        stars: '1.9k',
        prs: [
          { number: 2212, title: 'Fix ESLint debug output log level' },
          { number: 2186, title: 'Handle null configuration settings' },
        ],
      },
      {
        repo: 'microsoft/vscode-css-languageservice',
        prs: [
          { number: 558, title: 'Calculate specificity using decoded pseudo-selector names' },
          { number: 555, title: 'Preserve functional pseudo-selector arguments in hover previews' },
        ],
      },
      {
        repo: 'microsoft/vscode-json-languageservice',
        prs: [
          { number: 410, title: 'Preserve backtick runs in enum hover code spans' },
          { number: 409, title: 'Keep dollar expressions literal in plaintext schema hovers' },
        ],
      },
      {
        repo: 'microsoft/vscode-test-cli',
        prs: [{ number: 128, title: 'Retry transient coverage directory cleanup failures' }],
      },
    ],
  },
  {
    name: 'AI and machine learning',
    repos: [
      {
        repo: 'BerriAI/litellm',
        stars: '66k',
        prs: [{ number: 43501, title: 'Read missing generic chunk fields with defaults when streaming' }],
      },
      {
        repo: 'PrefectHQ/fastmcp',
        stars: '29k',
        prs: [{ number: 5195, title: 'Fix TokenCache handling for expired access tokens' }],
      },
      {
        repo: 'future-agi/future-agi',
        stars: '7.1k',
        prs: [
          { number: 1719, title: 'Correct Jaro transposition count' },
          { number: 1411, title: 'Preserve eval tags on version load' },
        ],
      },
      {
        repo: 'pytorch/rl',
        stars: '3.6k',
        prs: [{ number: 4754, title: 'Handle invalid masked categorical values' }],
      },
      {
        repo: 'Farama-Foundation/PettingZoo',
        stars: '3.5k',
        prs: [{ number: 1558, title: 'Handle zero-sized Box dimensions in padding wrappers' }],
      },
    ],
  },
  {
    name: 'Web and developer platforms',
    repos: [
      {
        repo: 'smithy-lang/smithy-typescript',
        prs: [
          { number: 2390, title: 'Preserve equals signs in query values' },
          { number: 2387, title: 'Reject unrepresentable event-stream Int64 numbers' },
        ],
      },
      {
        repo: 'adobe/react-spectrum',
        stars: '16k',
        prs: [{ number: 10173, title: 'Prevent DropZone focus on hidden file input click' }],
      },
      {
        repo: 'adobe/jsonschema2md',
        prs: [{ number: 778, title: 'Include falsy custom attributes' }],
      },
      {
        repo: 'octokit/request.js',
        prs: [{ number: 851, title: 'Preserve BigInt values when formatting HTTP errors' }],
      },
      {
        repo: 'octokit/webhooks.js',
        prs: [{ number: 1217, title: 'Aggregate primitive webhook handler failures' }],
      },
      {
        repo: 'javascript-tutorial/en.javascript.info',
        stars: '25k',
        prs: [{ number: 3435, title: 'Fix grammar in the tutorial text' }],
      },
    ],
  },
];

export const countPrs = (repos: ContributedRepo[]) => repos.reduce((sum, repo) => sum + repo.prs.length, 0);

const allRepos = contributionGroups.flatMap((group) => group.repos);
export const totalMerged = countPrs(allRepos);
export const totalRepos = allRepos.length;

export const prUrl = (repo: string, number: number) => `https://github.com/${repo}/pull/${number}`;

export const allMergedUrl =
  'https://github.com/search?q=author%3Apradeep-ramola+-user%3Apradeep-ramola+is%3Apr+is%3Amerged&type=pullrequests';

export interface FeaturedFix {
  repo: string;
  number: number;
  label: string;
  file: string;
  explanation: string;
  /** Lines from the merged diff. First character is '+', '-' or a space. */
  diff: string[];
}

export const featuredFixes: FeaturedFix[] = [
  {
    repo: 'Azure/azure-sdk-for-js',
    number: 40930,
    label: 'Azure SDK for JavaScript',
    file: 'core-client/src/serializer.ts',
    explanation: 'Midnight on 1 January 1970 is timestamp 0. The SDK read 0 as “no date” and returned undefined.',
    diff: [
      '-function unixTimeToDate(n: number): Date | undefined {',
      '-  if (!n) {',
      '-    return undefined;',
      '-  }',
      '+function unixTimeToDate(n: number): Date {',
      '   return new Date(n * 1000);',
      ' }',
    ],
  },
  {
    repo: 'PrefectHQ/fastmcp',
    number: 5195,
    label: 'FastMCP',
    file: 'fastmcp/utilities/token_cache.py',
    explanation: 'An access token that had already expired could be cached as if it were valid. Now it is dropped.',
    diff: [
      '+        now = time.time()',
      '+        expires_at = now + self._ttl',
      '+        if result.expires_at is not None:',
      '+            expires_at = min(expires_at, float(result.expires_at))',
      '+        if expires_at <= now:',
      '+            self._entries.pop(cache_key, None)',
      '+            return',
      '-        expires_at = time.time() + self._ttl',
      '-        if result.expires_at:',
      '-            expires_at = min(expires_at, float(result.expires_at))',
    ],
  },
  {
    repo: 'pytorch/rl',
    number: 4754,
    label: 'PyTorch RL',
    file: 'torchrl/data/tensor_specs.py',
    explanation: 'Checking an out-of-range action against a mask indexed past its end. Now the check returns False.',
    diff: [
      '         mask_expand = self.mask.expand(shape)',
      '+        if self.space.n != -1 and ((val < 0).any() or (val >= self.space.n).any()):',
      '+            return False',
      '         gathered = mask_expand.gather(-1, val.unsqueeze(-1).to(torch.long))',
      '         return gathered.all()',
    ],
  },
  {
    repo: 'microsoft/kiota-python',
    number: 936,
    label: 'Microsoft Kiota',
    file: 'kiota_serialization_json/json_parse_node.py',
    explanation: 'In Python, True counts as an integer, so a JSON true came back from the integer getter as a number.',
    diff: [
      '     def _get_int_value(value: Any) -> Optional[int]:',
      '+        if isinstance(value, bool):',
      '+            return None',
      '         return value if isinstance(value, int) else None',
    ],
  },
  {
    repo: 'octokit/request.js',
    number: 851,
    label: 'GitHub Octokit',
    file: 'src/fetch-wrapper.ts',
    explanation: 'An API error containing a very large integer crashed the error handler and hid the real error.',
    diff: [
      '-  return `Unknown error: ${JSON.stringify(data)}`;',
      '+  return `Unknown error: ${JSONStringify(data)}`;',
      ' }',
    ],
  },
];
