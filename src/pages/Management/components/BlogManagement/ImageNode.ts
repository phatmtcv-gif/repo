import { DecoratorNode, NodeKey, EditorConfig, LexicalNode, SerializedLexicalNode, Spread } from 'lexical';

export type SerializedImageNode = Spread<
  {
    src: string;
    altText: string;
    width?: string;
    height?: string;
    type: 'image';
  },
  SerializedLexicalNode
>;

export class ImageNode extends DecoratorNode<JSX.Element> {
  __src: string;
  __altText: string;
  __width: string | undefined;
  __height: string | undefined;

  static getType(): string {
    return 'image';
  }

  static clone(node: ImageNode): ImageNode {
    return new ImageNode(node.__src, node.__altText, node.__width, node.__height, node.__key);
  }

  constructor(src: string, altText: string, width?: string, height?: string, key?: NodeKey) {
    super(key);
    this.__src = src;
    this.__altText = altText;
    this.__width = width;
    this.__height = height;
  }

  createDOM(config: EditorConfig): HTMLElement {
    const span = document.createElement('span');
    span.style.display = 'inline-block';
    return span;
  }

  updateDOM(): false {
    return false;
  }

  decorate(): JSX.Element {
    // eslint-disable-next-line react/jsx-no-target-blank
    const imgElement = document.createElement('img');
    imgElement.src = this.__src;
    imgElement.alt = this.__altText;
    imgElement.style.maxWidth = '100%';
    imgElement.style.height = 'auto';
    imgElement.style.display = 'block';
    imgElement.style.margin = '8px 0';
    if (this.__width) imgElement.width = parseInt(this.__width) || undefined;
    if (this.__height) imgElement.height = parseInt(this.__height) || undefined;
    
    // Return as JSX element
    return imgElement as unknown as JSX.Element;
  }

  static importJSON(serializedNode: SerializedImageNode): ImageNode {
    const { src, altText, width, height } = serializedNode;
    return $createImageNode({
      src,
      altText,
      width,
      height
    });
  }

  exportJSON(): SerializedImageNode {
    return {
      src: this.__src,
      altText: this.__altText,
      width: this.__width,
      height: this.__height,
      type: 'image',
      version: 1
    };
  }

  getSrc(): string {
    return this.__src;
  }

  getAltText(): string {
    return this.__altText;
  }

  setSrc(src: string): void {
    const writable = this.getWritable();
    writable.__src = src;
  }

  setAltText(altText: string): void {
    const writable = this.getWritable();
    writable.__altText = altText;
  }
}

export function $createImageNode({
  src,
  altText,
  width,
  height
}: {
  src: string;
  altText: string;
  width?: string;
  height?: string;
}): ImageNode {
  return new ImageNode(src, altText, width, height);
}

export function $isImageNode(node: LexicalNode | null | undefined): node is ImageNode {
  return node instanceof ImageNode;
}

