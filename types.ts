
export interface MetaTag {
  name: string;
  content: string;
}

export interface HeadInfo {
  title: string;
  metaTags: MetaTag[];
}

export interface SemanticBlock {
  summary: string;
  components: string[];
}

export interface MainSection {
  tag: string;
  heading: string;
  summary: string;
  repeatedBlocks: string;
}

export interface PageAnalysis {
  url: string;
  headInfo: HeadInfo;
  header: SemanticBlock;
  mainSections: MainSection[];
  footer: SemanticBlock;
  internalLinks: string[];
}
   