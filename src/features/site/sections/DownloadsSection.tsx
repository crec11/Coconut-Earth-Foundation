import { Card, CardGrid } from '../../../components/ui/CardGrid';
import { PageIntro } from '../components/PageIntro';

const downloads = [
  {
    title: 'One-pager',
    description:
      'This one-page document summarizes the Coconut Earth Foundation mission and its proposed work.',
    fileName: 'coconut-earth-foundation-one-pager.pdf',
    href: '/docs/pdf/CEF_Donor_One_Page_Key_Points.pdf',
    size: '2.1 MB',
  },
  {
    title: 'Full slide deck',
    description:
      'The full presentation provides additional detail on the mission and proposed activities.',
    fileName: 'coconut-earth-foundation-full-slide-deck.pdf',
    href: '/docs/pdf/CEF_Donor_Full_Presentation.pdf',
    size: '24.3 MB',
  },
];

export function DownloadsSection() {
  return (
    <>
      <PageIntro
        eyebrow="Project documents"
        title="Review the available materials."
        lead="These documents summarize the Foundation's mission and proposed work. Prospective funders should also review the due diligence information on this site."
      />
      <CardGrid columns={2}>
        {downloads.map((document) => (
          <Card key={document.fileName} title={document.title}>
            <p className="caption">PDF document, {document.size}</p>
            <p>{document.description}</p>
            <a
              className="button button-primary"
              download={document.fileName}
              href={document.href}
              rel="noreferrer"
              target="_blank"
            >
              Download {document.title} PDF
            </a>
          </Card>
        ))}
      </CardGrid>
    </>
  );
}
