import React from "react"
import { graphql, StaticQuery } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { navigate } from 'gatsby-link'

import Layout from "../components/layout"
import Seo from "../components/seo"

import "../utils/normalize.css"
import "../utils/css/screen.css"
function encode(data) {
  return Object.keys(data)
    .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
    .join('&')
}
const ContactPage = ({ data }, location) => {
  const siteTitle = data.site.siteMetadata.title
  const social = data.site.siteMetadata.social
  return (
    <Layout title={siteTitle} social={social}>
      <Seo title={data.markdownRemark.frontmatter.title}
        description={data.markdownRemark.frontmatter.description} 
        image={data.markdownRemark.frontmatter.featuredimage.childImageSharp.gatsbyImageData.images.fallback.src}
        />
     
      <article className="contact-form page-template ">
      {data.markdownRemark.frontmatter.featuredimage && (
        <div className="post-content-image">
          <GatsbyImage
            image={getImage(data.markdownRemark.frontmatter.featuredimage)}
            className="kg-image"
            alt={data.markdownRemark.frontmatter.title} />
        </div>
      )}
        <div className="post-content-body">
          <h3 id="forms">Contact</h3>
          <form name="contact" method="POST" data-netlify="true" action="https://getform.io/f/allyvkqa"
          >
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="_gotcha" style={{display:'none !important'}} />
            <div className="row gtr-uniform">
              <div className="col-6 col-12-xsmall">
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Name"
                  required={true}
                />
              </div>
              <div className="col-6 col-12-xsmall">
                <input
                  type="email"
                  name="email"
                  id="demo-email"
                  placeholder="Email"
                  required={true}
                />
              </div>
              {/* Break */}
              <div className="col-12">
                <textarea
                  name="message"
                  id="message"
                  placeholder="Enter your message"
                  rows={6}
                  defaultValue={""}
                  required={true}
                />
              </div>
              {/* Break */}
              <div className="col-12">
                <ul className="actions">
                  <li>
                    <input
                      type="submit"
                      defaultValue="Send Message"
                      className="primary"
                    />
                  </li>
                </ul>
              </div>
            </div>
          </form>
        </div>
      </article>
    </Layout>
  )
}

const indexQuery = graphql`
  query {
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
    markdownRemark(frontmatter: {templateKey: {eq: "contact-page"}}) {
      frontmatter {
        title
        description
        featuredimage {
          childImageSharp {
            gatsbyImageData(layout: FULL_WIDTH)
                    }
        }
      }
      
    }
  }
`
const Named = (props) => (
  <StaticQuery
    query={indexQuery}
    render={data => (
      <ContactPage location={props.location} data={data} {...props} />
    )}
  />
)
export default Named;