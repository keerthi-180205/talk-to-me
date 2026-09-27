import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const leetcodeApiPlugin = () => ({
  name: 'leetcode-api',
  configureServer(server) {
    server.middlewares.use('/api/leetcode', async (req, res) => {
      try {
        const query = `query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            profile {
              ranking
            }
            submitStats {
              acSubmissionNum {
                difficulty
                count
                submissions
              }
              totalSubmissionNum {
                difficulty
                count
                submissions
              }
            }
          }
        }`;

        const response = await fetch('https://leetcode.com/graphql', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'Mozilla/5.0'
          },
          body: JSON.stringify({ query, variables: { username: '_keerthi-spec' } })
        });

        if (!response.ok) {
          throw new Error(`LeetCode API responded with status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.errors) {
          throw new Error(`GraphQL Errors: ${JSON.stringify(data.errors)}`);
        }

        const user = data?.data?.matchedUser;
        if (!user) {
          throw new Error("User not found or no data returned");
        }

        const acStats = user.submitStats?.acSubmissionNum || [];
        const totalStats = user.submitStats?.totalSubmissionNum || [];

        const getCount = (diff) => acStats.find(s => s.difficulty === diff)?.count || 0;
        const getSubmissions = (diff) => acStats.find(s => s.difficulty === diff)?.submissions || 0;
        const getTotalSubmissions = (diff) => totalStats.find(s => s.difficulty === diff)?.submissions || 0;

        const totalSolved = getCount('All');
        const easySolved = getCount('Easy');
        const mediumSolved = getCount('Medium');
        const hardSolved = getCount('Hard');
        
        const totalAcSubmissions = getSubmissions('All');
        const totalAllSubmissions = getTotalSubmissions('All');
        
        const acceptanceRate = totalAllSubmissions > 0 
          ? ((totalAcSubmissions / totalAllSubmissions) * 100).toFixed(2) 
          : 0;

        const result = {
          totalSolved,
          easySolved,
          mediumSolved,
          hardSolved,
          ranking: user.profile?.ranking || 0,
          acceptanceRate: parseFloat(acceptanceRate)
        };

        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(result));
      } catch (error) {
        console.error("Backend Error in /api/leetcode:", error.message);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: error.message }));
      }
    });
  }
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), leetcodeApiPlugin()],
})
