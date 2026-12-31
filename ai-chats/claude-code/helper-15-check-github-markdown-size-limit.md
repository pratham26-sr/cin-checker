# Helper 15: Check GitHub Markdown size limit

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 22:35:58 IST to 29 December 2026, 22:36:12 IST |
| Contains | 2 tool calls |
| Agent ID | `agent-a437af801689bf7c0` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 22:35:58 IST

Fetch https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits (and if it lacks the answer, https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files ). Quote the exact sentences saying above what file size GitHub shows a text or Markdown file as plain text rather than rendered, and above what size it isn't displayed at all. Give the URL each quote came from. If neither page says so, say that.

<details>
<summary>Tool call 1 · WebFetch: https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits · 22:36:00</summary>

**url:** `https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits`

**prompt:**

```text
Does this page state above what file size GitHub displays a text or Markdown file as plain text rather than rendered, and above what size it is not displayed at all? If so, quote the exact sentences verbatim. If not, say the page does not contain this.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files · 22:36:00</summary>

**url:** `https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files`

**prompt:**

```text
Does this page state above what file size GitHub displays a text or Markdown file as plain text rather than rendered, and above what size it is not displayed at all? If so, quote the exact sentences verbatim. If not, say the page does not contain this.
```

</details>

<details>
<summary>Output of tool call 1 · 22:36:06</summary>

```text
Fetched https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits from a non-preapproved source (HTTP 200 OK, text/markdown, 6946 characters).
<fetched-web-content>
# Repository limits

Learn about limitations for repositories.

Certain types of repository resources can be quite large, requiring excessive processing on GitHub. Because of this, limits are set to ensure requests complete in a reasonable amount of time. Exceeding the recommended maximum limit increases the risk of degraded repository health, which includes, but is not limited to, slow response times for basic Git operations and UI latency.

> [!NOTE] While following these guidelines can improve repository stability, it does not guarantee supportability, as other factors may lead to unexpected behavior.

Most of the limits below affect both GitHub and the API.

## Repository size

To ensure optimal performance and manageability, we recommend staying within the following maximum limits for repository structure and size.

* **On-disk size**: 10 GB

  On-disk size refers to the size of the `.git` folder (the compressed form of the repository). Large repositories can slow down fetch operations and increase clone times for developers and CI. To manage repository size:

  * Use Git Large File Storage (Git LFS) for binary files.
  * Store programmatically generated files outside of Git, such as in object storage.

* **Directory width (number of entries in a single directory)**: 3,000

  Directories containing numerous frequently modified files can significantly increase repository maintenance costs and degrade the performance of basic Git operations. Segmenting files into a shallow directory structure will reduce the size of these trees and result in less new data created.

* **Directory depth**: 50

  Deep directory trees can make history-walking operations slower.

* **Number of branches**: 5,000

  Large numbers of branches can result in unnecessary data in fetch operations, leading to slow transfer times or in extreme cases throttled repository performance.

## Activity

To avoid throttling and performance issues, we recommend staying within the following operational limits.

* **Push size**: This limit is enforced at 2 GB.

* **Single object size**:

  The recommended maximum limit is 1 MB. This is enforced at 100 MB. To track large files in a Git repository, we recommend using Git LFS. See [About Git Large File Storage](/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage).

* **Git read operations (e.g. fetches, clones)**:

  The recommended maximum limit is 15 operations per second per repository. Large amounts of read operations can result in throttled performance for a repository. Automated processes such as CI, machine users, or third-party applications, can degrade a repository's performance in some cases. Consider optimizing your CI's clone strategy and/or using a repository cache server. Note that shallow clones will impose less cost and burden on the server than full clones and therefore may perform better.

* **Push rate**: The recommended maximum limit is 6 pushes per minute per repository.

## Text limits

GitHub displays formatted previews of some files, such as Markdown and Mermaid diagrams. GitHub always attempts to render these previews if the files are small (generally less than 2 MB), but more complex files may time out and either fall back to plain text or not be displayed at all. These files are always available in their raw formats, which are served through `raw.githubusercontent.com`; for example, `https://raw.githubusercontent.com/octocat/Spoon-Knife/main/index.html`. Click the **Raw** button to get the raw URL for a file.

## Pull requests limits

To reduce delays and performance issues in repositories with high pull request activity, we recommend staying within the following limits.

* **Open pull requests (against the same branch)**: 1,000

  Having many open pull requests targeting the same branch can slow down mergeability checks or lead to timeouts. If you're using a merge queue, consider disabling the "require this branch to be up to date before merging" setting. This limits mergeability checks to only the pull requests in the queue.

* **Pull request merge rate**: 1 merged pull request per minute

  Each merge triggers mergeability checks for all open pull requests, which can cause performance bottlenecks—especially in busy repositories. This can also lead to a race-to-merge situation that impacts developer productivity. To reduce load, disable the "require this branch to be up to date before merging" setting when using a merge queue.

## Diff limits

Because diffs can become very large, we impose these limits on diffs for commits, pull requests, and compare views:

* In a pull request, no total diff may exceed *20,000 lines that you can load* or *1 MB* of raw diff data.
* No single file's diff may exceed *20,000 lines that you can load* or *500 KB* of raw diff data. *Four hundred lines* and *20 KB* are automatically loaded for a single file.
* The maximum number of files in a single diff is limited to *300*.
* The maximum number of renderable files (such as images, PDFs, and GeoJSON files) in a single diff is limited to *25*.

Some portions of a limited diff may be displayed, but anything exceeding the limit is not shown.

## Commit listings limits

The compare view and pull requests pages display a list of commits between the `base` and `head` revisions. These lists are limited to **250** commits. If they exceed that limit, a note indicates that additional commits are present (but they're not shown).

The maximum count of commits displayed on the Commits tab is **10,000**. Use other tools such as `git rev-list --count mybranch` to count and enumerate a high volume of commits when needed.

## Rebase limits

Merging a pull request using the "Rebase and merge" option is limited to **100** commits.  If you have a pull request with more than 100 commits, you need to create a merge commit, squash and merge, or split the commits up into multiple pull requests.

## Organization and account limits

Organizations and accounts may not exceed **100,000** repositories. When an account surpasses **50,000** repositories, a banner will appear, noting the approaching limit. Additionally, administrators will receive email notifications, and the audit log will update every additional 5,000 repositories created. See [About repositories](/en/repositories/creating-and-managing-repositories/about-repositories#about-repository-ownership).

Separate safeguard limits apply to users and teams in organizations, and to users and organizations in enterprise accounts. See [Organization and enterprise account limits](/en/organizations/managing-organization-settings/organization-and-enterprise-account-limits).

## Integrations and GitHub Apps

When building an integration on GitHub, store user-generated data in their own GitHub accounts rather than centralizing it in your account. This ensures users retain full control over their work and helps you avoid exceeding repository limits.
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 2 · 22:36:08</summary>

````text
Fetched https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files from a non-preapproved source (HTTP 200 OK, text/markdown, 17914 characters).
<fetched-web-content>
# Working with non-code files

GitHub supports rendering and diffing in a number of non-code file formats.

## Rendering and diffing images

GitHub can display several common image formats, including PNG, JPG, GIF, PSD, and SVG. In addition to simply displaying them, there are several ways to compare differences between versions of those image formats.

> [!NOTE]
>
> * GitHub does not support comparing the differences between PSD files.
> * If you are using the Firefox browser, SVGs on GitHub may not render.

### Viewing images

You can directly browse and view images in your repository on GitHub.

SVGs don't currently support inline scripting or animation.

### Viewing differences

You can visually compare images in three different modes: [2-up](#2-up), [swipe](#swipe), and [onion skin](#onion-skin).

#### 2-up

**2-up** is the default mode; it gives you a quick glimpse of both images. In addition, if the image has changed size between versions, the actual dimension change is displayed. This should make it very apparent when things are resized, such as when assets are upgraded to higher resolutions.

![Screenshot of a diff for an image in 2-up mode. The larger image on the right is outlined in green. The image on the left is outlined in red.](/assets/images/help/repository/images-2up-view.png)

#### Swipe

**Swipe** lets you view portions of your image side by side. Not sure if colors shifted between different versions? Drag the swipe slider over the area in question and compare the pixels for yourself.

![Screenshot of a diff for an image in swipe mode. A line down the center divides the image into new, outlined in green, and old, outlined in red.](/assets/images/help/repository/images-swipe-view.png)

#### Onion skin

**Onion Skin** really comes in handy when elements move around by small, hard to notice amounts. Did an icon shift two pixels to the left? Drag the opacity slider back a bit and notice if things move around.

## 3D File Viewer

GitHub can host and render 3D files with the *.stl* extension.

When looking directly at an STL file on GitHub you can:

* Click and drag to spin the model.
* Right click and drag to translate the view.
* Scroll to zoom in and out.
* Click the different view modes to change the view.

### Fixing slow performance

If you see <svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-info" aria-label="the info icon" role="img"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"></path></svg> in the corner of the viewer, with the tooltip "WebGL powered hardware support not available," then the WebGL technology is not available on your browser.

WebGL is necessary to take advantage of your computer's hardware to its fullest. We recommend you try browsers like [Chrome](https://www.google.com/intl/en/chrome/browser/) or [Firefox](https://www.mozilla.org/en-US/firefox/new/), which ship with WebGL enabled.

### Error: "Unable to display"

If your model is invalid, GitHub may not be able to display the file. In addition, files that are larger than 10 MB are too big for GitHub to display.

### Embedding your model elsewhere

To display your 3D file elsewhere on the internet, modify this template and place it on any HTML page that supports JavaScript:

```html
<script src="https://embed.github.com/view/3d/<username>/<repo>/<ref>/<path_to_file>"></script>
```

For example, if your model's URL is [`github.com/skalnik/secret-bear-clip/blob/master/stl/clip.stl`](https://github.com/skalnik/secret-bear-clip/blob/master/stl/clip.stl), your embed code would be:

```html
<script src="https://embed.github.com/view/3d/skalnik/secret-bear-clip/master/stl/clip.stl"></script>
```

By default, the embedded renderer is 420 pixels wide by 620 pixels high, but you can customize the output by passing height and width variables as parameters at the end of the URL, such as `?height=300&width=500`.

> [!NOTE]
> `ref` can be a branch or the hash to an individual commit (like `2391ae`).

### Rendering in Markdown

You can embed ASCII STL syntax directly in Markdown. For more information, see [Creating diagrams](/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams#creating-stl-3d-models).

## Rendering CSV and TSV data

GitHub supports rendering tabular data in the form of *.csv* (comma-separated) and .*tsv* (tab-separated) files.

![Screenshot of a rendered CSV file, with data shown in a table format.](/assets/images/help/repository/rendered-csv.png)

When viewed, any *.csv* or *.tsv* file committed to a repository on GitHub automatically renders as an interactive table, complete with headers and row numbering. By default, we'll always assume the first row is your header row.

You can link to a particular row by clicking the row number, or select multiple rows by holding down the shift key. Just copy the URL and send it to a friend.

### Searching data

If you want to find a certain value in your dataset, you can start typing in the search bar directly above the file. The rows will filter automatically.

### Handling errors

Occasionally, you may discover that your CSV or TSV file isn't rendering. In those instances, a message appears above your raw text, suggesting what the error may be.

![Screenshot of a text view of a CSV file. In the header, a message points out an error: "No commas found in this CSV file in line 0."](/assets/images/help/repository/csv-render-error.png)

Common errors include:

* Mismatched column counts. You must have the same number of separators in each row, even if the cell is blank
* Exceeding the file size. Our rendering only works for files up to 512 KB. Anything bigger than that slows down the browser.
* Using unsupported delimiters, such as semicolons instead of commas.

## Rendering PDF documents

GitHub supports rendering of PDF documents.

Currently, links within PDFs are ignored.

## Rendering differences in prose documents

Commits and pull requests that include prose documents have the ability to represent those documents with *source* and *rendered* views.

The source view shows the raw text that has been typed, while the rendered
view shows how that text would look once it's rendered on GitHub. For example,
this might be the difference between showing `**bold**` in Markdown, and **bold** in the rendered view.

Prose rendering is supported for rendered documents supported by [github/markup](https://github.com/github/markup):

* Markdown
* AsciiDoc
* Textile
* ReStructuredText
* Rdoc
* Org
* Creole
* MediaWiki
* Pod

To see the changes made to the document as part of a commit, click <svg version="1.1" width="16" height="16" viewBox="0 0 16 16" class="octicon octicon-file" aria-label="Display the rich diff" role="img"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z"></path></svg>.

![Screenshot of the diff for a Markdown file. In the header of the file, a file icon is outlined in dark orange.](/assets/images/help/repository/rendered-prose-diff.png)

This "rich diff" highlights the code that has been added and removed.

![Screenshot of the diff for a Markdown file. The old text, "@octo-org/core", is struck out with a red background. The new text has a green background.](/assets/images/help/repository/rendered-prose-changes.png)

### Disabling Markdown rendering

When viewing a Markdown file, you can click **Code** at the top of the file to disable Markdown rendering and view the file's source instead.

![Screenshot of a Markdown file in a repository showing options for interacting with the file. A button, labeled "Code", is outlined in dark orange.](/assets/images/help/writing/display-markdown-as-source-global-nav-update.png)

Disabling Markdown rendering enables you to use source view features, such as line linking, which is not possible when viewing rendered Markdown files.

### Visualizing attribute changes

We provide a tooltip describing changes to attributes that, unlike words, would not otherwise be visible in the rendered document. For example, if a link URL changes from one website to another, we'd show a tooltip like this: "href: /octo-org-repo/blob/CONTRIBUTING -> /octo-org/octo-repo/blob/docs/CONTRIBUTING."

![Screenshot of the diff for a Markdown file. The tooltip over the "CONTRIBUTING file" link contains the URL changes from the example above.](/assets/images/help/repository/prose-diff-attributes.png)

### Commenting on changes

[Commit comments](/en/pull-requests/how-tos/review-pull-requests/commenting-on-a-pull-request) can only
be added to files within the *source* view, on a line-by-line basis.

### Linking to headers

As with [other rendered prose documents](/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes),
hovering over a header in your document creates a link icon. You can link readers
of your rendered prose diff to specific sections.

### Viewing complex diffs

Some pull requests involve a large number of changes with large, complex documents. When the changes take too long to analyze, GitHub can't always produce a rendered view of the changes. If this happens, you'll see an error message when you click the rendered button.

You can still use the source view to analyze and comment on changes.

### Viewing HTML elements

We don't directly support rendered views of commits to HTML documents. Some formats, such as Markdown, let you embed arbitrary HTML in a document. When these documents are shown on GitHub, some of that embedded HTML can be shown in a preview, while some (like an embedded YouTube video) cannot.

In general, rendered views of changes to a document containing embedded HTML will show changes to the elements that are supported in GitHub's view of the document. Changes to documents containing embedded HTML should always be reviewed in both the rendered and source views for completeness.

## Mapping GeoJSON/TopoJSON files on GitHub

GitHub supports rendering GeoJSON and TopoJSON map files within GitHub repositories. Commit the file as you would normally using a `.geojson` or `.topojson` extension. Files with a `.json` extension are also supported, but only if `type` is set to `FeatureCollection`, `GeometryCollection`, or `topology`. Then, navigate to the path of the GeoJSON/TopoJSON file on GitHub.

### Geometry types

Maps on GitHub use [Leaflet.js](http://leafletjs.com) and support all the geometry types outlined in [the geoJSON spec](http://www.geojson.org/geojson-spec.html) (Point, LineString, Polygon, MultiPoint, MultiLineString, MultiPolygon, and GeometryCollection). TopoJSON files should be type "Topology" and adhere to the [TopoJSON spec](https://github.com/mbostock/topojson/wiki/Specification).

### Embedding your map elsewhere

Want to make your GeoJSON map available someplace other than GitHub? Simply modify this template, and place it in any HTML page that supports JavaScript (for example, [GitHub Pages](https://pages.github.com)):

```html
<script src="https://embed.github.com/view/geojson/<username>/<repo>/<ref>/<path_to_file>"></script>
```

For example, if your map's URL is [github.com/benbalter/dc-wifi-social/blob/master/bars.geojson](https://github.com/benbalter/dc-wifi-social/blob/master/bars.geojson), your embed code would be:

```html
<script src="https://embed.github.com/view/geojson/benbalter/dc-wifi-social/master/bars.geojson"></script>
```

By default, the embedded map 420px x 620px, but you can customize the output by passing height and width variables as parameters at the end, such as `?height=300&width=500`.

> [!NOTE]
> `ref` can be a branch or the hash to an individual commit (like `2391ae`).

### Mapping in Markdown

You can embed GeoJSON and TopoJSON directly in Markdown. For more information, see [Creating diagrams](/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams#creating-geojson-and-topojson-maps).

### Clustering

If your map contains a large number of markers (roughly over 750), GitHub will automatically cluster nearby markers at higher zoom levels. Simply click the cluster or zoom in to see individual markers.

### Something's up with the underlying map

The underlying map data (street names, roads, etc.) are driven by [OpenStreetMap](http://www.openstreetmap.org/), a collaborative project to create a free editable map of the world. If you notice something's not quite right, since it's open source, simply [sign up](https://www.openstreetmap.org/user/new) and submit a fix.

### Troubleshooting GeoJSON/TopoJSON files

If you're having trouble rendering GeoJSON files, ensure you have a valid GeoJSON file by running it through a [GeoJSON linter](http://geojsonlint.com/). If your points aren't appearing where you'd expect (for example, in the middle of the ocean), it's likely that the data is in a projection which is currently unsupported. Currently, GitHub only supports the `urn:ogc:def:crs:OGC:1.3:CRS84` projection.

Additionally, if your `.geojson` file is especially large (over 10 MB), it is not possible to render within the browser. If that's the case, you'll generally see a message that says we can't show files that large.

It may still be possible to render the data by converting the `.geojson` file to [TopoJSON](https://github.com/mbostock/topojson), a compression format that, in some cases, can reduce filesize by up to 80%. Of course, you can always break the file into smaller chunks (such as by state or by year), and store the data as multiple files within the repository.

### Further reading about GeoJSON/TopoJSON

* [Azure Maps documentation](https://docs.microsoft.com/en-us/azure/azure-maps/)
* [TopoJSON Wiki](https://github.com/mbostock/topojson/wiki)

## Working with Jupyter Notebook files on GitHub

When you add Jupyter Notebook or IPython Notebook files with a *.ipynb* extension on GitHub, they will render as static HTML files in your repository.

The interactive features of the notebook, such as custom JavaScript plots, will not work in your repository on GitHub. For an example, see [*Linking and Interactions.ipynb*](https://github.com/bokeh/bokeh-notebooks/blob/main/tutorial/06%20-%20Linking%20and%20Interactions.ipynb).

To view your Jupyter notebook with JavaScript content rendered or to share your notebook files with others you can use [nbviewer](https://nbviewer.jupyter.org/). For an example, see [*Linking and Interactions.ipynb*](https://nbviewer.jupyter.org/github/bokeh/bokeh-notebooks/blob/main/tutorial/06%20-%20Linking%20and%20Interactions.ipynb) rendered on nbviewer.

To view a fully interactive version of your Jupyter Notebook, you can set up a notebook server locally. For more information, see [Jupyter's official documentation](http://jupyter.readthedocs.io/en/latest/index.html).

### Troubleshooting Jupyter Notebook files

If you're having trouble rendering Jupyter Notebook files in static HTML, you can convert the file locally on the command line by using the [`nbconvert` command](https://github.com/jupyter/nbconvert):

```shell
jupyter nbconvert --to html NOTEBOOK-NAME.ipynb
```

### Further reading about Jupyter Notebook

* [Jupyter Notebook's GitHub repository](https://github.com/jupyter/jupyter_notebook)
* [Gallery of Jupyter Notebooks](https://github.com/jupyter/jupyter/wiki)

## Displaying Mermaid files on GitHub

GitHub supports rendering Mermaid files within repositories. Commit the file as you would normally using a `.mermaid` or `.mmd` extension. Then, navigate to the path of the Mermaid file on GitHub.

For example, if you add a `.mmd` file with the following content to your repository:

```text
graph TD
    A[Friend's Birthday] -->|Get money| B(Go shopping)
    B --> C{Let me think}
    C -->|One| D["Cool <br> Laptop"]
    C -->|Two| E[iPhone]
    C -->|Three| F[fa:fa-car Car]
```

When you view the file in the repository, it is rendered as a flow chart.

![Screenshot of a flow chart. Two arrows point from a box labeled "A" to boxes labeled "B" and "C," and two more arrows point from "B" and "C" to "D."](/assets/images/help/repository/mermaid-file-diagram.png)

### Troubleshooting Mermaid files

If your chart does not render at all, verify that it contains valid Mermaid Markdown syntax by checking your chart with the [Mermaid live editor](https://mermaid.live/edit).

If the chart displays, but does not appear as you'd expect, you can create a new [GitHub Community discussion](https://github.com/orgs/community/discussions/categories/general), and add the `Mermaid` label.

#### Known issues

* Sequence diagram charts frequently render with additional padding below the chart, with more padding added as the chart size increases. This is a known issue with the Mermaid library.
* Actor nodes with popover menus do not work as expected within sequence diagram charts. This is due to a discrepancy in how JavaScript events are added to a chart when the Mermaid library's API is used to render a chart.
* Not all charts are a11y compliant. This may affect users who rely on a screen reader.

### Mermaid in Markdown

You can embed Mermaid syntax directly in Markdown. For more information, see [Creating diagrams](/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams#creating-mermaid-diagrams).

### Further reading about Mermaid

* [Mermaid.js documentation](https://mermaid-js.github.io/mermaid/#/)
* [Mermaid.js live editor](https://mermaid.live/edit)
</fetched-web-content>
````

</details>

### Helper · 29 December 2026, 22:36:12 IST

The first page answers part of the question, but neither page gives a size at which a text or Markdown file switches to plain text or is hidden.

From https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits, under "Text limits":

- "GitHub always attempts to render these previews if the files are small (generally less than 2 MB)"
- "but more complex files may time out and either fall back to plain text or not be displayed at all."

The page gives no exact cutoff for either outcome. The 2 MB figure is "generally," and the fallback depends on whether a file is "more complex" and times out.

From https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files, the page has no plain-text or not-displayed threshold for text or Markdown files. It does give limits for other formats: CSV/TSV files over 512 KB, and GeoJSON files "over 10 MB" that cannot be rendered. Those do not answer your question.
