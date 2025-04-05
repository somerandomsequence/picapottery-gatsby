import React from "react";
import PropTypes from "prop-types";
import { graphql } from "gatsby";
import { GatsbyImage,getImage } from "gatsby-plugin-image";
import Layout from "../components/layout"
import Seo from "../components/seo"
// eslint-disable-next-line

const BioPage = (props) => {

    const { markdownRemark: post, site } = props.data;
    const keywords = site.siteMetadata.keywords;

    return (
        <Layout location={props.location} title={site.siteMetadata.title } social={site.siteMetadata.social}>
        <Seo keywords={keywords}
          title={post.frontmatter.title}
          description={post.frontmatter.description || ''}
        />
        <article
          className={`post-content no-image`}
        >
          {post.frontmatter.description && (
            <p className="post-content-excerpt">{post.frontmatter.description}</p>
          )}
          {post.frontmatter.featuredimage && (
            <div className="post-content-image">
              <GatsbyImage
                image={getImage(post.frontmatter.featuredimage)}
                className="kg-image"
                alt={post.frontmatter.title} />
            </div>
          )}
          <div
            className="post-content-body"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
          <footer className="post-content-footer">
          </footer>
        </article>
      </Layout>
    );
};

BioPage.propTypes = {
    data: PropTypes.object.isRequired,
};

export default BioPage;

export const BioPageQuery = graphql`
  query BioPage {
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
    markdownRemark(frontmatter: {templateKey: {eq: "bio-page"}}) {
        frontmatter {
          title
          description
            featuredimage {
              childImageSharp {
                gatsbyImageData(layout: FULL_WIDTH)
          
              }
            }
        }
        html
      }
  }
`;