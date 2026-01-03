export function constructMetadata(title: string, description?: string, slug?: string) {
  return {
    title: slug ? `${slug} | @${title}` :  title,
    description: description || slug ? `Check out this post by ${title}` : `View posts by ${title}`,
    openGraph: {
      title: title,
      description: 'Post description here',
      type: 'article',
      images: [
        {
          url: '/savLogo.png', // Or a dynamic image from post data
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@tykki',
    },
  };
}