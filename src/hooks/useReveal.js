import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
export function useReveal() {
  const location = useLocation();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.1 });
    const watch = (root) => {
      if (root.matches?.('[data-reveal]:not(.is-visible)')) observer.observe(root);
      root.querySelectorAll?.('[data-reveal]:not(.is-visible)').forEach((element) => observer.observe(element));
    };
    watch(document);
    // Results and lazily loaded routes can arrive after the first render.
    const mountedContent = new MutationObserver((changes) => {
      for (const change of changes) change.addedNodes.forEach(watch);
    });
    mountedContent.observe(document.body, { childList: true, subtree: true });
    return () => {
      mountedContent.disconnect();
      observer.disconnect();
    };
  }, [location.pathname]);
}
