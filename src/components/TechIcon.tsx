import {
  ArrowLeftRight,
  CloudCog,
  FlaskConical,
  Layers,
  Network,
  Radio,
  ScrollText,
  Webhook,
  Workflow,
} from 'lucide-react';
import {
  siBitbucket,
  siCss,
  siDatadog,
  siDocker,
  siExpress,
  siGit,
  siGithub,
  siGithubactions,
  siGo,
  siGooglecloud,
  siGrafana,
  siHtml5,
  siJavascript,
  siLinux,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siPrometheus,
  siReact,
  siRedis,
  siServerless,
  siTraefikproxy,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';

interface TechIconProps {
  name: string;
  color: string;
  size?: number;
}

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  'Node.js': siNodedotjs,
  NestJS: siNestjs,
  Express: siExpress,
  Go: siGo,
  React: siReact,
  'Next.js': siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Redis: siRedis,
  'Google Cloud': siGooglecloud,
  Serverless: siServerless,
  Docker: siDocker,
  Nginx: siNginx,
  Traefik: siTraefikproxy,
  Linux: siLinux,
  Prometheus: siPrometheus,
  Grafana: siGrafana,
  Datadog: siDatadog,
  Git: siGit,
  GitHub: siGithub,
  Bitbucket: siBitbucket,
  'GitHub Actions': siGithubactions,
  'Bitbucket Pipelines': siBitbucket,
};

export function TechIcon({ name, color, size = 15 }: TechIconProps) {
  if (name === 'AWS') {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden="true">
        <path
          fill="currentColor"
          d="M36.379 53.64c0 1.56.168 2.825.465 3.75c.336.926.758 1.938 1.347 3.032c.207.336.293.672.293.969c0 .418-.254.84-.8 1.261l-2.653 1.77c-.379.25-.758.379-1.093.379c-.422 0-.844-.211-1.266-.59a13.3 13.3 0 0 1-1.516-1.98a34 34 0 0 1-1.304-2.485q-4.924 5.813-12.38 5.813c-3.535 0-6.355-1.012-8.421-3.032c-2.063-2.023-3.114-4.718-3.114-8.086c0-3.578 1.262-6.484 3.833-8.671c2.566-2.192 5.976-3.286 10.316-3.286c1.43 0 2.902.125 4.46.336c1.56.211 3.161.547 4.845.926v-3.074c0-3.2-.676-5.43-1.98-6.734C26.061 32.633 23.788 32 20.546 32c-1.473 0-2.988.168-4.547.547a33.4 33.4 0 0 0-4.547 1.433c-.676.293-1.18.461-1.473.547c-.296.082-.507.125-.675.125c-.59 0-.883-.422-.883-1.304v-2.063c0-.676.082-1.18.293-1.476c.21-.293.59-.586 1.18-.883q2.21-1.137 5.304-1.895c2.063-.547 4.254-.8 6.57-.8c5.008 0 8.672 1.136 11.032 3.41c2.316 2.273 3.492 5.726 3.492 10.359v13.64Zm-17.094 6.403c1.387 0 2.82-.254 4.336-.758c1.516-.508 2.863-1.433 4-2.695c.672-.8 1.18-1.684 1.43-2.695c.254-1.012.422-2.23.422-3.665v-1.765a34 34 0 0 0-3.871-.719a32 32 0 0 0-3.961-.25c-2.82 0-4.883.547-6.274 1.684c-1.387 1.136-2.062 2.734-2.062 4.84c0 1.98.504 3.453 1.558 4.464c1.012 1.051 2.485 1.559 4.422 1.559m33.809 4.547c-.758 0-1.262-.125-1.598-.422c-.34-.254-.633-.84-.887-1.64L40.715 29.98c-.25-.843-.38-1.39-.38-1.687c0-.672.337-1.05 1.013-1.05h4.125c.8 0 1.347.124 1.644.421c.336.25.59.84.84 1.64l7.074 27.876l6.57-27.875c.208-.84.462-1.39.797-1.64c.34-.255.93-.423 1.688-.423h3.367c.8 0 1.348.125 1.684.422c.336.25.633.84.8 1.64l6.653 28.212l7.285-28.211c.25-.84.547-1.39.84-1.64c.336-.255.887-.423 1.644-.423h3.914c.676 0 1.055.336 1.055 1.051c0 .21-.043.422-.086.676s-.125.59-.293 1.05L80.801 62.57c-.254.84-.547 1.387-.887 1.64c-.336.255-.883.423-1.598.423h-3.62c-.801 0-1.348-.13-1.684-.422c-.34-.297-.633-.844-.801-1.684l-6.527-27.16l-6.485 27.117c-.21.844-.46 1.391-.8 1.684c-.337.297-.926.422-1.684.422Zm54.105 1.137c-2.187 0-4.379-.254-6.484-.758s-3.746-1.055-4.84-1.684c-.676-.379-1.137-.8-1.305-1.18a2.9 2.9 0 0 1-.254-1.18v-2.148c0-.882.336-1.304.97-1.304q.376 0 .757.129c.25.082.629.25 1.05.418a23 23 0 0 0 4.634 1.476c1.683.336 3.324.504 5.011.504c2.653 0 4.715-.465 6.145-1.39c1.433-.926 2.191-2.274 2.191-4c0-1.18-.379-2.145-1.136-2.946c-.758-.8-2.192-1.516-4.254-2.191l-6.106-1.895c-3.074-.969-5.348-2.398-6.734-4.293c-1.39-1.855-2.106-3.918-2.106-6.105q0-2.655 1.137-4.676a10.8 10.8 0 0 1 3.031-3.453c1.262-.965 2.696-1.684 4.38-2.188s3.452-.715 5.304-.715c.926 0 1.894.043 2.82.168c.969.125 1.852.293 2.738.461c.84.211 1.641.422 2.399.676q1.137.379 1.77.758c.59.336 1.011.672 1.261 1.05q.38.509.379 1.391v1.98c0 .884-.336 1.348-.969 1.348c-.336 0-.883-.171-1.597-.507q-3.604-1.641-8.086-1.641c-2.399 0-4.293.379-5.598 1.18c-1.309.797-1.98 2.02-1.98 3.746c0 1.18.421 2.191 1.261 2.988c.844.8 2.403 1.602 4.633 2.316l5.98 1.895c3.032.969 5.22 2.316 6.524 4.043s1.938 3.707 1.938 5.895c0 1.812-.38 3.453-1.094 4.882c-.758 1.434-1.77 2.696-3.074 3.707c-1.305 1.051-2.864 1.809-4.672 2.36c-1.895.586-3.875.883-6.024.883m0 0"
        />
        <path
          fill="#FF9900"
          d="M118 73.348c-4.432.063-9.664 1.052-13.621 3.832c-1.223.883-1.012 2.062.336 1.894c4.508-.547 14.44-1.726 16.21.547c1.77 2.23-1.976 11.62-3.663 15.79c-.504 1.26.59 1.769 1.726.8c7.41-6.231 9.348-19.242 7.832-21.137c-.757-.925-4.388-1.79-8.82-1.726M1.63 75.859c-.927.116-1.347 1.236-.368 2.121c16.508 14.902 38.359 23.872 62.613 23.872c17.305 0 37.43-5.43 51.281-15.66c2.273-1.688.297-4.254-2.02-3.204c-15.534 6.57-32.421 9.77-47.788 9.77c-22.778 0-44.8-6.273-62.653-16.633c-.39-.231-.755-.304-1.064-.266z"
        />
      </svg>
    );
  }

  if (name === 'Azure') {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden="true">
        <path
          fill="#0078D4"
          d="M46.09.002h40.685L44.541 125.137a6.485 6.485 0 0 1-6.146 4.413H6.733a6.48 6.48 0 0 1-5.262-2.699a6.47 6.47 0 0 1-.876-5.848L39.944 4.414A6.49 6.49 0 0 1 46.09 0z"
          transform="translate(.587 4.468) scale(.91904)"
        />
        <path
          fill="#005BA1"
          d="M97.28 81.607H37.987a2.743 2.743 0 0 0-1.874 4.751l38.1 35.562a6 6 0 0 0 4.087 1.61h33.574z"
        />
        <path
          fill="#50E6FF"
          d="M98.055 4.408A6.48 6.48 0 0 0 91.917.002H46.575a6.48 6.48 0 0 1 6.137 4.406l39.35 116.594a6.476 6.476 0 0 1-6.137 8.55h45.344a6.48 6.48 0 0 0 6.136-8.55z"
          transform="translate(.587 4.468) scale(.91904)"
        />
      </svg>
    );
  }

  const icon = SIMPLE_ICON_MAP[name];
  if (icon) {
    const iconFill = color === 'currentColor' ? 'currentColor' : color || `#${icon.hex}`;
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={iconFill} aria-hidden="true">
        <path d={icon.path} />
      </svg>
    );
  }

  const lucideProps = { size: Math.max(13, size - 1), strokeWidth: 2, color };

  switch (name) {
    case 'REST APIs':
      return <ArrowLeftRight {...lucideProps} />;
    case 'Webhooks':
      return <Webhook {...lucideProps} />;
    case 'Background Jobs':
      return <Workflow {...lucideProps} />;
    case 'Microservices':
      return <Network {...lucideProps} />;
    case 'AWS CDK':
      return <CloudCog {...lucideProps} />;
    case 'Docker Compose':
      return <Layers {...lucideProps} />;
    case 'Loki':
      return <ScrollText {...lucideProps} />;
    case 'Alloy':
      return <Radio {...lucideProps} />;
    case 'Testing':
      return <FlaskConical {...lucideProps} />;
    default:
      return (
        <span
          style={{
            display: 'inline-block',
            width: 7,
            height: 7,
            borderRadius: '50%',
            backgroundColor: color,
          }}
        />
      );
  }
}
