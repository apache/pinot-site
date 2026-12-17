export type DescriptionContent = string | { text: string; url: string };
interface Feature {
    imageSrc: string;
    title: string;
    description: DescriptionContent[];
}

const featuresData: Feature[] = [
    {
        imageSrc: '/static/images/features/fast_queries.svg',
        title: 'Sub-Second Queries',
        description: [
            'Filter and aggregate petabyte data sets with P90 latencies in the tens of milliseconds — fast enough to return live results interactively in the UI.'
        ]
    },
    {
        imageSrc: '/static/images/features/high_concurrency.svg',
        title: 'High Concurrency',
        description: [
            'With applications and AI agents querying Pinot directly, it can serve hundreds of thousands of concurrent queries per second.'
        ]
    },
    {
        imageSrc: '/static/images/features/batch_ingest.svg',
        title: 'Real-Time Streaming Ingestion',
        description: [
            'Ingest from ',
            { text: 'Apache Kafka', url: 'https://kafka.apache.org/' },
            ', ',
            { text: 'Apache Pulsar', url: 'https://pulsar.apache.org/' },
            ', and ',
            { text: 'AWS Kinesis', url: 'https://aws.amazon.com/kinesis/' },
            ' in real time. Batch ingest from Hadoop, Spark, AWS S3, and more. Combine batch and streaming sources into a single table for querying.'
        ]
    },
    {
        imageSrc: '/static/images/features/upsert.svg',
        title: 'Upserts',
        description: [
            'Ingest the same record many times, but see only the latest value at query time. ',
            {
                text: 'Upserts',
                url: 'https://docs.pinot.apache.org/basics/data-import/upsert'
            },
            ' are built-in and production-tested since version 0.6.'
        ]
    },
    {
        imageSrc: '/static/images/features/versatile_joins.svg',
        title: 'Versatile Joins',
        description: [
            'Use Pinot’s multi-stage engine for ',
            {
                text: 'distributed SQL joins',
                url: 'https://docs.pinot.apache.org/build-with-pinot/querying-and-sql/sql-syntax/joins'
            },
            ', including FULL OUTER JOIN, between two fact tables or a fact table and a dimension table.'
        ]
    },
    {
        imageSrc: '/static/images/features/options.svg',
        title: 'Rich Indexing Options',
        description: [
            'Choose from pluggable indexes including ',
            {
                text: 'timestamp',
                url: 'https://docs.pinot.apache.org/basics/indexing/timestamp-index'
            },
            ', ',
            {
                text: 'inverted',
                url: 'https://docs.pinot.apache.org/basics/indexing/inverted-index'
            },
            ', ',
            {
                text: 'StarTree',
                url: 'https://docs.pinot.apache.org/basics/indexing/star-tree-index'
            },
            ', ',
            {
                text: 'Bloom filter',
                url: 'https://docs.pinot.apache.org/basics/indexing/bloom-filter'
            },
            ', ',
            { text: 'range', url: 'https://docs.pinot.apache.org/basics/indexing/range-index' },
            ', ',
            {
                text: 'text',
                url: 'https://docs.pinot.apache.org/basics/indexing/text-search-support'
            },
            ', ',
            { text: 'JSON', url: 'https://docs.pinot.apache.org/basics/indexing/json-index' },
            ', and ',
            {
                text: 'geospatial',
                url: 'https://docs.pinot.apache.org/basics/indexing/geospatial-support'
            },
            ' options.'
        ]
    },
    {
        imageSrc: '/static/images/features/built_scale.svg',
        title: 'Built for Scale',
        description: [
            'Pinot is horizontally scalable and fault-tolerant, adaptable to workloads across the storage and throughput spectrum.'
        ]
    },
    {
        imageSrc: '/static/images/features/sql_query.svg',
        title: 'SQL Query Interface',
        description: [
            'The highly standard ',
            {
                text: 'SQL query interface',
                url: 'https://docs.pinot.apache.org/users/user-guide-query/querying-pinot'
            },
            ' is accessible through a built-in query editor and a REST API.'
        ]
    },
    {
        imageSrc: '/static/images/features/multitenancy.svg',
        title: 'Built-in Multitenancy',
        description: [
            'Manage and secure data in isolated logical namespaces for cloud-friendly resource management. ',
            {
                text: 'Learn more about multitenancy',
                url: 'https://docs.pinot.apache.org/basics/concepts/tenant'
            },
            '.'
        ]
    }
];

export default featuresData;
