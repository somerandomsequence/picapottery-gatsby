import React from "react";
// import PropTypes from "prop-types";
import { graphql, Link } from "gatsby";
import Layout from "../components/layout"
import Seo from "../components/seo"
import PostCard from "../components/postCard"

// eslint-disable-next-line
const IndexPage = ({ data }) => {
    const siteTitle = data.site.siteMetadata.title
    const social = data.site.siteMetadata.social
    const posts = data.allMarkdownRemark.edges
    const keywords = data.site.siteMetadata.keywords
    let postCounter = 0

    return (
        <Layout title={siteTitle} social={social}>
            <Seo keywords={keywords}
                title={data.markdownRemark.frontmatter.title}
                description={data.markdownRemark.frontmatter.description ||  ''}
                image={data.markdownRemark.frontmatter.thumbnail.childImageSharp.fluid.src}
            />           
            <div className="post-feed">
                {posts.map(({ node }) => {
                    postCounter++
                    return (
                        <PostCard
                            key={node.fields.slug}
                            count={postCounter}
                            node={node}
                            postClass={`post`}
                        />
                    )
                })}
                <article
                  className={`post-card with-image`}
                  style={
                    {
                      backgroundImage: `url(${data.markdownRemark.frontmatter.shopimage.childImageSharp.fluid.src})`,
                    }
                  }
                >
                  <Link to={`http://${social.etsy}.etsy.com`} 
                        className="post-card-link">
                    <div className="post-card-content">
                      <h2 className="post-card-title">
                        Shop
                      </h2>
                    </div>
                  </Link>
                </article>
            </div>
        </Layout>
    )
}
export default IndexPage
export const IndexPageQuery = graphql`
  query IndexPage {
    site {
        siteMetadata {
          title
          social{
            instagram
            bluesky
            threads
            etsy
          }    
        }
      }
      markdownRemark(frontmatter: {templateKey: {eq: "index-page"}}) {
        frontmatter {
          title
          description
          shopimage {
            childImageSharp {
              fluid(maxWidth: 1360) {
                ...GatsbyImageSharpFluid
              }
            }
          }
          thumbnail {
            childImageSharp {
              fluid(maxWidth: 1360) {
                ...GatsbyImageSharpFluid
              }
            }
          }
        }
      }
      allMarkdownRemark(
        filter: {frontmatter: {pagetype: {eq: "main"}}}
        limit: 30
        sort: {frontmatter: {number: ASC}}
      ) {
        edges {
          node {
            fields {
              slug
            }
            frontmatter {
              date(formatString: "MMMM DD,YYYY")
              title
              description
              thumbnail {
                childImageSharp {
                  fluid(maxWidth: 1360) {
                    ...GatsbyImageSharpFluid
                  }
                }
              }
            }
          }
        }
      }
  }
`;