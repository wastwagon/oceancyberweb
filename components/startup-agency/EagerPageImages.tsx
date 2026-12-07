import Script from "next/script";

/**
 * Next.js marks most images lazy, so the file request starts only as you scroll.
 * Flip that to eager as each image enters the document, including images added later.
 */
const EAGER_IMAGES = `(function(){function mark(img){if(img&&img.getAttribute("loading")==="lazy")img.setAttribute("loading","eager");}function scan(node){if(!node||node.nodeType!==1)return;if(node.tagName==="IMG")mark(node);var list=node.querySelectorAll?node.querySelectorAll("img[loading=lazy]"):[];for(var i=0;i<list.length;i++)mark(list[i]);}scan(document.documentElement);new MutationObserver(function(records){for(var i=0;i<records.length;i++){var added=records[i].addedNodes;for(var j=0;j<added.length;j++)scan(added[j]);}}).observe(document.documentElement,{childList:true,subtree:true});})();`;

export function EagerPageImages() {
  return (
    <Script id="eager-page-images" strategy="beforeInteractive">
      {EAGER_IMAGES}
    </Script>
  );
}
