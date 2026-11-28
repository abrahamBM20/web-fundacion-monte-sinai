import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fundacionInfo } from '../data';

const PolicySection = styled.section`
  min-height: 70vh;
  padding: ${({ theme }) => theme.spacing['3xl']} ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.backgroundAlt};
`;

const PolicyContent = styled.article`
  max-width: 860px;
  margin: 0 auto;
  padding: clamp(1.5rem, 5vw, 3.5rem);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.md};

  h1,
  h2 {
    color: ${({ theme }) => theme.colors.navy};
  }

  h1 {
    margin-bottom: ${({ theme }) => theme.spacing.xs};
  }

  h2 {
    margin: ${({ theme }) => theme.spacing.xl} 0 ${({ theme }) => theme.spacing.sm};
    font-size: 1.25rem;
  }

  p,
  li {
    color: ${({ theme }) => theme.colors.darkGray};
    line-height: 1.75;
  }

  a {
    color: ${({ theme }) => theme.colors.primary};
    overflow-wrap: anywhere;
  }
`;

const LastUpdated = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.gray} !important;
  font-size: 0.9rem;
`;

const ReturnLink = styled(Link)`
  display: inline-flex;
  margin-top: ${({ theme }) => theme.spacing.xl};
  font-weight: 600;
`;

const PrivacyPolicyPage = () => (
  <>
    <Helmet>
      <title>Política de Privacidad | Fundación Monte Sinaí Chile</title>
      <meta
        name="description"
        content="Conoce cómo Fundación Monte Sinaí Chile trata la información que compartes al contactarnos."
      />
      <link rel="canonical" href="https://www.fundacionmontesinaichile.cl/privacidad" />
      <meta name="robots" content="index, follow" />
    </Helmet>

    <PolicySection>
      <PolicyContent>
        <h1>Política de Privacidad</h1>
        <LastUpdated>Última actualización: noviembre de 2026</LastUpdated>

        <p>
          En {fundacionInfo.nombre} respetamos tu privacidad. Esta política explica qué información
          se utiliza cuando nos contactas a través de este sitio.
        </p>

        <h2>Responsable y contacto</h2>
        <p>
          La organización responsable es {fundacionInfo.nombre}. Puedes escribirnos a{' '}
          <a href={`mailto:${fundacionInfo.contacto.email}`}>{fundacionInfo.contacto.email}</a>.
        </p>

        <h2>Formulario de contacto</h2>
        <p>
          El formulario solicita tu nombre, correo electrónico y mensaje. Al continuar, el sitio
          prepara esos datos en un borrador de tu aplicación de correo; no los envía directamente
          ni los almacena en nuestros servidores. El mensaje solo se remite a la Fundación si
          confirmas el envío desde tu aplicación de correo. Si no tienes una configurada, puedes
          escribirnos directamente a la dirección indicada arriba.
        </p>
        <p>
          Cuando recibimos tu correo, usamos la información que incluyas para responder tu consulta
          o coordinar comunicaciones relacionadas con la labor de la Fundación. No la utilizamos
          para enviar publicidad masiva ni la vendemos a terceros. Conservamos los mensajes solo
          durante el tiempo necesario para atenderlos y realizar el seguimiento correspondiente.
        </p>

        <h2>Enlaces a redes sociales</h2>
        <p>
          Este sitio contiene enlaces a plataformas externas. Al visitarlas, el tratamiento de tus
          datos se rige por las políticas de privacidad de cada plataforma.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Puedes solicitar información, actualización o eliminación de los datos personales que nos
          hayas enviado, escribiendo a{' '}
          <a href={`mailto:${fundacionInfo.contacto.email}`}>{fundacionInfo.contacto.email}</a>.
          Atenderemos tu solicitud conforme a la normativa chilena aplicable.
        </p>

        <ReturnLink to="/">Volver al inicio</ReturnLink>
      </PolicyContent>
    </PolicySection>
  </>
);

export default PrivacyPolicyPage;
