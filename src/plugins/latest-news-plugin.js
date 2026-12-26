module.exports = function latestNewsPlugin() {
  return {
    name: 'knowbook-latest-news-plugin',
    async allContentLoaded({allContent, actions}) {
      const blogData = allContent['docusaurus-plugin-content-blog']?.default;
      const rawPosts = blogData?.blogPosts || [];

      const posts = rawPosts
        .map((post, index) => ({
          uid: `${post.metadata.permalink || post.id}-${index}`,
          id: post.id,
          title: post.metadata.title,
          date: post.metadata.date,
          permalink: post.metadata.permalink,
          featured: Boolean(
            post.metadata.frontMatter?.featured ||
              post.metadata.frontMatter?.important
          ),
        }))
        .sort((a, b) => new Date(b.date) - new Date(a.date));

      actions.setGlobalData({
        posts,
        builtAt: new Date().toISOString(),
      });
    },
  };
};